const express = require('express')
const router = express.Router()
const bookcontroller = require('../controllers/bookcontroller')
const {auth} = require('../middleware/authentication')


router.get('/get',bookcontroller.getbooks); 
router.get('/id',bookcontroller.getbookbyId);

router.post('/create',bookcontroller.createBook); 
router.get('/mybooks/me',bookcontroller.getmybook); 
router.put('/update',bookcontroller.updatebook);
router.delete('/delet',bookcontroller.deletebook); 

module.exports = router;