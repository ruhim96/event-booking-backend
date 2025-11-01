// user , admin 
const mongoose = require('mongoose');
const bcrypt =  require('bcryptjs');

const userSchema = mongoose.Schema({
    name : {type :  String , required : true},
    email : {type : String, required :true},
    password : {type : String, required : true},
    role : {type : String , enum : ['user', 'admin'], default : 'user'},
    createdAt : {type : Date , default : Date.now},
});

//password hashing
// on every time password is changed hash is re generated...
userSchema.pre('save' , async function(next){
    if(!this.isModified('password')){
        next();
    }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password , salt);
  next();
});

// compare
// custom method on top of user Schema
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword , this.password);
}

module.exports = mongoose.model('User', userSchema );