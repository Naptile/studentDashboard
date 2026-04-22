const mongoose = require('mongoose');

//schema

const studentSchema = new mongoose.Schema({
    name:{type:String,required:true},
    age:{type:Number,required:true},
    email:{type:String,unique:true,required:true}
},{timestamps:true});

//models

const Student = mongoose.model('Student',studentSchema)

module.exports = Student;