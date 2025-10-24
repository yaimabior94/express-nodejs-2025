var express = require('express');
var router = express.Router();

/* GET about page. */
router.get('/', function(req, res, next) {
  res.render('about', { title: 'About Us', message: 'This is a simple Express.js app using EJS!' });
});

module.exports = router;
