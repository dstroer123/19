class UserController {
    constructor() {
        this.users = [
            { id: 1, name: "Ivan" },
            { id: 2, name: "Anna" },
            { id: 3, name: "Alex" }
        ];
    }

    getAllUsers(req, res) {
        res.json(this.users);
    }

    getUserById(req, res) {
        const { id } = req.params;

        const user = this.users.find(u => u.id == id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    }

    getUserFromForm(req, res) {
        const { id } = req.query;

        const user = this.users.find(u => u.id == id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    }
}

module.exports = new UserController();