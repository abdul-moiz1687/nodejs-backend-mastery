const express = require('express')
const {getUsers,getUser,createUser,updateUserController,patchUserController,deleteUserController} = require('../controllers/userController')
const router = express.Router()

router.get('/users',getUsers)
router.get('/users/:id',getUser)
router.post('/users',createUser)
router.put('/users/:id',updateUserController)
router.patch('/users/:id',patchUserController)
router.delete('/users/:id',deleteUserController)

module.exports = router;