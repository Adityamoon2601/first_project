const bcrypt = require('bcrypt')
const hashPassword = async (password) => {
    try{
        let saltRounds = 10;
        let hashedPassword = await bcrypt.hash(password,saltRounds)
        return hashedPassword
    }
    catch(error)
    {
        console.log(error)
    }
}

const comparePassword = (password,hashedPassword)=>{
    return bcrypt.compare(password,hashedPassword)
}

module.exports = { hashPassword , comparePassword}