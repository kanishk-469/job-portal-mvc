export default class UserModel {
  constructor(id, name, email, password) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.password = password;
  }

  static GetAllRecruiters() {
    return users;
  }

  static SignUpRecruiter(user) {
    const newUser = new UserModel(
      users.length + 1,
      user.name,
      user.email,
      user.password
    );
    users.push(newUser);
    return newUser;
  }
  static SignInRecruiter() {}
}

export const users = [];
// export const users = [
//   new UserModel(1, "recruiter_1", "recruiter_1@gmail.com", "recruiter123"),
//   new UserModel(2, "recruiter_2", "recruiter_2@gmail.com", "recruiter123"),
//   new UserModel(3, "recruiter_3", "recruiter_3@gmail.com", "recruiter123"),
//   new UserModel(4, "recruiter_4", "recruiter_4@gmail.com", "recruiter123"),
// ];

// console.log(users);
