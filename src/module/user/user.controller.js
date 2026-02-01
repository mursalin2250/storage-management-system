import { userLoginService } from "./user.service.js";
import generateResponse from "../../utils/generateResponse.js";

export const createUser = async(req,res) => {
    try {
        const user = await createUserSerivce(req.body);
        res.status(201).json(generateResponse(true, 201, "User created successfully!", user));
    } catch (error) {
        console.error(error);
        res.status(500).json(generateResponse(false, 500, error.message, null));
    }
}

export const userLogin = async (req,res) => {
    try {
        const user = await userLoginService(req.body);
        res.status(200).json(generateResponse(true, 200, "user login successful", user));
    } catch (error) {
        console.log(error);
        res.status(500).json(generateResponse(false, 500, error.message, null));
    }
}