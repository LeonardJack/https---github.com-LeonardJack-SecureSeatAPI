const express = require('express');
const {poolPromise } = require('../config/database');

const router = express.Router();

router.get('/',async (req, res) => {
    try{
        const pool = await poolPromise;

        const result = await pool.request().query(`
            SELECT
                Id,
                Location,
                Date,
                Title,
                Description,
                Category,
                Time,
                Owner,
                dateCreated,
                ImageUrl
            FROM Shows
            WHERE Date >= GETDATE()
            ORDER BY Date ASC
            `);
        res.json(result.recordset);
    }
    catch (err) {
        console.error('Error fetching shows:', err);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const pool = await poolPromise;
        
        const result = await pool.request()
        .input('showId', id)
        .query(`
            SELECT
                Id,
                Location,
                Date,
                Title,
                Description,
                Category,
                Time,
                Owner,
                dateCreated,
                ImageUrl
            FROM Shows
            WHERE Id = @showId
            `);
        if (result.recordset.length === 0){
            return res.status(404).json({error: 'Show not found'});
        }
        
        res.json(result.recordset);
    }
    catch (err) {
        console.error('Error fetching show:', err);
    }
});

module.exports = router;