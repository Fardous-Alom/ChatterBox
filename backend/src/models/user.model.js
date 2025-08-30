import mongoose, { model, Schema } from "mongoose"
const UserSchema = new Schema({
  email: {type: String, required: true, unique: true},
  fullName: {type: String, required: true},
  password: {type: String, required: true, minlength: 6},
  profilePic: {type: String, default: ""}
},{timestamps: true});

const User = model("User", UserSchema);
export default User;