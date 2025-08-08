const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator');
const userModel = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


router.get('/test', (req, res) => {
  res.send('hello user router test ')
})

router.post('/register',
  body('email').trim().isEmail().isLength({ min: 13 }),
  body('password').trim().isLength({ min: 5 }),
  body('username').trim().isLength({ min: 5 }),
  async (req, res) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        message: 'invalid data'
      })
    }


    const { email, username, password } = req.body
    const hashPassword = await bcrypt.hash(password, 10)

    const newUser = await userModel.create({
      username,
      email,
      password: hashPassword
    })

    res.json(newUser)
  })

router.post('/login',
  body('username').trim().isLength({ min: 3 }),
  body('password').trim().isLength({ min: 5 }),
  async (req, res) => {

    const errors = validationResult(req)

    if (!errors.isEmpty()) {
      return res.send(400).json({
        error: errors.array(),
        message: 'invalid data'
      })
    }

    const { username, password } = req.body
    try {
      const user = await userModel.findOne({ username });

      if (!user) {
        return res.status(400).json({
          message: 'Username is incorrect',
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({
          message: 'Password is incorrect',
        });
      }

      const token = jwt.sign(
        {
          id: user._id,
          email: user.email,
          username: user.username,
        },
        process.env.JWT_SECRET,
        { expiresIn: '1d' } // optional expiration
      );

      res.cookie('token',token)
      res.json({message:'logged-in'})
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ message: 'Internal server error' });
    }


  })





  // store for email verification codes
const verificationCodes = new Map();
const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();
const sendEmail = require('../utils/mailer');

// Step 1: Send Code
router.post('/register-request', async (req, res) => {
  const { email, username, password } = req.body;

  const code = generateCode();

  verificationCodes.set(email, {
    code,
    username,
    password,
    expiresAt: Date.now() + 5 * 60 * 1000
  });

  try {
    await sendEmail(email, code);
    res.json({ message: 'Verification code sent to email' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send email', error: err.message });
  }
});

// Step 2: Verify Code and Register
router.post('/verify-code', async (req, res) => {
  const { email, code } = req.body;
  const data = verificationCodes.get(email);

  if (!data) return res.status(400).json({ message: 'No code found for this email' });
  if (Date.now() > data.expiresAt) return res.status(400).json({ message: 'Code expired' });
  if (code !== data.code) return res.status(400).json({ message: 'Invalid code' });

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await userModel.create({
    email,
    username: data.username,
    password: hashedPassword
  });

  verificationCodes.delete(email);
  res.json({ message: 'User registered', user });
});


module.exports = router
