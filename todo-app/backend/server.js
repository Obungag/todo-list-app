require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.get('/todos', async (req, res) => {
    const { data, error } = await supabase
        .from('todos')
        .select('*');

    if (error) {
        return res.status(500).json({ error: error.message });
    }
    res.json(data);
});

app.post('/todos', async (req, res) => {
    const { data, error } = await supabase
        .from('todos')
        .insert([{ text: req.body.text, completed: false }])
        .select()
        .single();

    if (error) {
        return res.status(500).json({ error: error.message });
    }
    res.status(201).json(data);
});

app.put('/todos/:id', async (req, res) => {
    const { id } = req.params;
    
    const { error } = await supabase
        .from('todos')
        .update({ completed: req.body.completed })
        .eq('id', id);

    if (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
    res.json({ success: true });
});

app.delete('/todos/:id', async (req, res) => {
    const { id } = req.params;

    const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);

    if (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
    res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
