class UserController {
    getUsers() {
        return "Список пользователей";
    }

    createUser() {
        return "Пользователь создан";
    }
}

const userController = new UserController();

console.log(userController.getUsers());
console.log(userController.createUser());