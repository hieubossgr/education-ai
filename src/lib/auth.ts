export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  enrolledCourses: string[];
}

const USERS_KEY = 'mathpro9_users';
const CURRENT_USER_KEY = 'mathpro9_current_user';

// Initialize with test user
const initializeUsers = () => {
  const users = getUsers();
  if (users.length === 0) {
    const testUser: User = {
      id: '1',
      name: 'Nguyễn Hiếu',
      email: 'hieubossgr@gmail.com',
      phone: '0375570525',
      password: 'hieu1234',
      enrolledCourses: []
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([testUser]));
  }
};

const getUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const register = (name: string, email: string, phone: string, password: string): { success: boolean; message: string } => {
  initializeUsers();
  const users = getUsers();
  
  if (users.find(u => u.email === email || u.phone === phone)) {
    return { success: false, message: 'Email hoặc số điện thoại đã được sử dụng' };
  }

  const newUser: User = {
    id: Date.now().toString(),
    name,
    email,
    phone,
    password,
    enrolledCourses: []
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { success: true, message: 'Đăng ký thành công' };
};

export const login = (emailOrPhone: string, password: string): { success: boolean; message: string; user?: User } => {
  initializeUsers();
  const users = getUsers();
  const user = users.find(u => (u.email === emailOrPhone || u.phone === emailOrPhone) && u.password === password);

  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
    return { success: true, message: 'Đăng nhập thành công', user };
  }

  return { success: false, message: 'Email/Số điện thoại hoặc mật khẩu không đúng' };
};

export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): Omit<User, 'password'> | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const resetPassword = (emailOrPhone: string): { success: boolean; message: string } => {
  const users = getUsers();
  const user = users.find(u => u.email === emailOrPhone || u.phone === emailOrPhone);

  if (user) {
    return { success: true, message: `Link khôi phục mật khẩu đã được gửi đến ${user.email}` };
  }

  return { success: false, message: 'Không tìm thấy tài khoản' };
};

export const enrollCourse = (courseSlug: string) => {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;

  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === currentUser.id);
  
  if (userIndex !== -1) {
    if (!users[userIndex].enrolledCourses.includes(courseSlug)) {
      users[userIndex].enrolledCourses.push(courseSlug);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      
      const { password: _, ...updatedUser } = users[userIndex];
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
      return true;
    }
  }
  return false;
};

// Initialize users on load
initializeUsers();
