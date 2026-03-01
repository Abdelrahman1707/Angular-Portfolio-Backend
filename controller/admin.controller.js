// login

const  adminLogin = async (req, res) => {
    const { username, password } = req.body;
    console.log('Admin login attempt:',process.env.ADMIN_USERNAME, process.env.ADMIN_PASSWORD);
    console.log(req.body);
    if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
        res.status(200).json({ message: 'Login successful' });
    } else {
        res.status(401).json({ message: 'Invalid username or password' });
    }
}


module.exports = {
    adminLogin
}
// XA7 DA MWALA3