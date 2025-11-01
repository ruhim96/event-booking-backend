const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "please provide all details" });
  }

  // user exists or not
  const userExists = await userModel.findOne({ email: email });
  if (userExists) {
    return res.status(401).json({
      msg: "user already exists..",

    });
  }
  try {
    const user = await new userModel({ name, email, role, password });
    await user.save();

    const paylod = { id: user.id };
    const token = jwt.sign(paylod, process.env.JWT_SECRET);

    res.json({
      msg: "user registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
    console.log("reached inside catch bllock");
    res
      .status(500)
      .json({ msg: "error while user registration", error: error.msg });
  }
};

exports.getAllUser = async(req,res) => {
    const users = await userModel.find();
    res.status(200).json(users);
}

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(401).json({ msg: "please provide login credentials.." });
  }

  const user = await userModel.findOne({ email: email });
  if (!user) {
    return res.status(404).json({ msg: "user does not exists..." });
  }

  const isPasswordMatch = await user.matchPassword(password);

  if (!isPasswordMatch) {
    return res.status(400).json({ msg: "Invalid Credentials" });
  }

  try {
    const paylod = { id: user.id };
    const token = jwt.sign(paylod, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        msg: "login sucessfully",
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "error while login" });
  }

  // comparing user/mactching user password

  // res.json({msg : "user login successfully"})
};

exports.profile = async (req, res) => {
  const id = req.params.id;
  console.log(id, "before query");
  // const user = await userModel.findById(req.params.id);
  const user = await userModel.findById(id);
  console.log(user, "after query hits..");
  try {
    if (!user) {
      return res.status(404).json({ msg: "user does not exists..." });
    }
    res.status(200).json({ msg: "user succssfully fetched", user });
  } catch (error) {
    res.status(500).json({ msg: "error during user fetching..." });
  }
};
