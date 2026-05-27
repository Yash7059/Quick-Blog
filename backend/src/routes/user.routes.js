import {Router} from "express";
import{verifyjwt} from '../middlewares/Auth.middlewares.js'
import {registerUser,loginUser,logoutUser,updateUser,refreshAccessToken,getCurrentUser,changePassword} from '../controllers/user.controllers.js'

const router=Router();

router.route("/signup").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(verifyjwt,logoutUser);
router.route("/update-profile").patch(verifyjwt,updateUser);
router.route("/profile").get(verifyjwt,getCurrentUser);
router.route("/change-password").patch(verifyjwt,changePassword);

export default router