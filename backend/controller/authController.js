const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const safeUser = (user) => {
  user = {
    _id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
  };
  return user;
};

const signUp = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    //username = '';
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "all field are require",
      });
    }

    const user = await User.create({ username, email, password, role });

    const payload = {
      id: user._id,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    return res.status(201).json({
      status: "success",
      data: {
        user: safeUser(user),
        token: token,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "email and pawssword are require!",
      });
    }

    //get user
    const user = await User.findOne({ email });

    const isMatch = await bcrypt.compare(password, user.password); // true or false

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const payload = {
      id: user._id,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    return res.status(200).json({
      status: "success",
      data: {
        user: safeUser(user),
        token: token,
      },
    });
  } catch (err) {
    return res.status(400).json({
      message: err.message,
    });
  }
};
const getMe = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      user: req.user,
    },
  });
};

module.exports = { signUp, signIn, getMe };
