const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {Organisation, User, Log} = require('../models');

module.exports = {
    register: async (req, res) => {
        try {
            const {orgName, adminName, email, password} = req.body;

            const org = await Organisation.create({name:orgName});
            const hash = await bcrypt.hash(password, 10);

            const user = await User.create({
                organisationId: org.id,
                email,
                name: adminName,
                password_hash: hash
            });

            await Log.create({
                organisationId: org.id,
                userId: user.id,
                action: "organisation_created",
                meta: {orgName}
            });
            
            const token = jwt.sign(
                {userId: user.id, orgId: org.id},
                process.env.JWT_SECRET
            )

            res.status(201).json({token});

        } catch(error) {
            res.status(400).json({error: error.message});
        }
    },

    login: async (req, res) => {
        try {
            const {email, password} = req.body;

            const user = await User.findOne({where: {email}});
            if (!user) return res.statu(400).json({message: "User not found"});

            const match = await bcrypt.compare(password, user.password_hash);
            if (!match) return res.status(400).json({message: "Incorrect password"});

            const token = jwt.sign(
                {userId: user.id, orgId:user.organisationId},
                process.env.JWT_SECRET
            )

            await Log.create({
                organisationId: user.organisationId,
                userId: user.id,
                action: "login"
            });
            res.json({token});
        } catch (error) {
            res.status(400).json({error: error.message});
        }
    }
}