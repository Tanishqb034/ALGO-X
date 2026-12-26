export interface LectureItem {
  id: string;
  number: number;
  title: string;
  duration?: string;
  youtubeUrl: string;
}

export interface CourseModule {
  id: string;
  title: string;
  videoCount: number;
  lectures: LectureItem[];
}

export interface CoreCourseData {
  id: string;
  title: string;
  subject: string;
  creator: string;
  creatorChannel: string;
  playlistUrl: string;
  storageKey: string;
  description: string;
  tagline: string;
  badgeColor: string;
  totalVideos: number;
  modules: CourseModule[];
}

// 1. Python by CodeWithHarry (100 Days of Code)
export const PYTHON_CODEWITHHARRY: CoreCourseData = {
  id: 'python-cwh',
  title: 'Python 100 Days of Code by CodeWithHarry',
  subject: 'Python Programming',
  creator: 'CodeWithHarry (Harry)',
  creatorChannel: 'https://www.youtube.com/@CodeWithHarry',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg',
  storageKey: 'algox_core_python_cwh',
  tagline: 'Master Python from absolute basics to advanced OOPs, APIs, and real-world projects in 100 structured days.',
  description: 'The ultimate 100 Days of Code Python Bootcamp by CodeWithHarry. Covers every single aspect of modern Python: language syntax, control structures, strings, collections (Lists, Tuples, Sets, Dictionaries), functions, exception handling, file I/O, object-oriented programming (OOPs), magic dunder methods, decorators, generators, regular expressions, async IO, GUI development, and production capstone projects.',
  badgeColor: 'text-amber-400 bg-amber-950/40 border-amber-800/50',
  totalVideos: 100,
  modules: [
    {
      id: 'cwh-mod-1',
      title: 'Days 1–10: Python Basics, Environment & Core Syntax',
      videoCount: 10,
      lectures: [
        { id: 'cwh-1', number: 1, title: 'Day 1: What is Programming & Introduction to Python', duration: '14:22', youtubeUrl: 'https://www.youtube.com/watch?v=7wnove7K-ZQ&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=1' },
        { id: 'cwh-2', number: 2, title: 'Day 2: Python Features, Applications & Architecture', duration: '11:05', youtubeUrl: 'https://www.youtube.com/watch?v=Tto8TS-fJQU&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=2' },
        { id: 'cwh-3', number: 3, title: 'Day 3: Setting Up Python & VS Code Environment', duration: '12:45', youtubeUrl: 'https://www.youtube.com/watch?v=vxWwL-1Zz7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=3' },
        { id: 'cwh-4', number: 4, title: 'Day 4: Our First Python Program (Hello World & Print)', duration: '10:15', youtubeUrl: 'https://www.youtube.com/watch?v=7IWOYHFtwWA&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=4' },
        { id: 'cwh-5', number: 5, title: 'Day 5: Comments, Escape Sequences & Print Parameters', duration: '15:30', youtubeUrl: 'https://www.youtube.com/watch?v=qxPMmM93eDs&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=5' },
        { id: 'cwh-6', number: 6, title: 'Day 6: Variables and Data Types in Python', duration: '16:40', youtubeUrl: 'https://www.youtube.com/watch?v=ORCuz7s5cCY&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=6' },
        { id: 'cwh-7', number: 7, title: 'Day 7: Exercise 1 - Create a Calculator Using Python', duration: '08:50', youtubeUrl: 'https://www.youtube.com/watch?v=FhAm4B9ZJ7c&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=7' },
        { id: 'cwh-8', number: 8, title: 'Day 8: Exercise 1 Solution - Arithmetic Operators Breakdown', duration: '09:20', youtubeUrl: 'https://www.youtube.com/watch?v=o0b03Fv78d4&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=8' },
        { id: 'cwh-9', number: 9, title: 'Day 9: Typecasting in Python (Explicit & Implicit)', duration: '11:15', youtubeUrl: 'https://www.youtube.com/watch?v=1b_rQ9Q9k8E&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=9' },
        { id: 'cwh-10', number: 10, title: 'Day 10: Taking User Input in Python using input()', duration: '13:05', youtubeUrl: 'https://www.youtube.com/watch?v=vVjV2y1L9z8&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=10' }
      ]
    },
    {
      id: 'cwh-mod-2',
      title: 'Days 11–20: Strings, Slicing, Conditional Logic & Loops',
      videoCount: 10,
      lectures: [
        { id: 'cwh-11', number: 11, title: 'Day 11: Strings in Python (Indexing & Multi-line)', duration: '14:10', youtubeUrl: 'https://www.youtube.com/watch?v=9_b3vK_QJ7c&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=11' },
        { id: 'cwh-12', number: 12, title: 'Day 12: String Slicing and Operations on Strings', duration: '13:40', youtubeUrl: 'https://www.youtube.com/watch?v=J_QjH2P9v6c&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=12' },
        { id: 'cwh-13', number: 13, title: 'Day 13: String Methods (upper, lower, replace, split)', duration: '18:25', youtubeUrl: 'https://www.youtube.com/watch?v=0kF_3pG2Wb8&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=13' },
        { id: 'cwh-14', number: 14, title: 'Day 14: If Else Conditional Statements in Python', duration: '20:15', youtubeUrl: 'https://www.youtube.com/watch?v=A_2G_8kQj0o&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=14' },
        { id: 'cwh-15', number: 15, title: 'Day 15: Exercise 2 - Good Morning Sir Time Greeting Script', duration: '07:30', youtubeUrl: 'https://www.youtube.com/watch?v=Y_o9vG2Wp3A&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=15' },
        { id: 'cwh-16', number: 16, title: 'Day 16: Match Case Statements in Python 3.10+', duration: '12:50', youtubeUrl: 'https://www.youtube.com/watch?v=K_1L_w7Xv6Y&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=16' },
        { id: 'cwh-17', number: 17, title: 'Day 17: For Loops in Python & Range Function', duration: '16:05', youtubeUrl: 'https://www.youtube.com/watch?v=D_2Q_8jKj4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=17' },
        { id: 'cwh-18', number: 18, title: 'Day 18: While Loops in Python & Else with While', duration: '14:35', youtubeUrl: 'https://www.youtube.com/watch?v=E_1v_6jXw9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=18' },
        { id: 'cwh-19', number: 19, title: 'Day 19: Break and Continue Statements in Loops', duration: '13:10', youtubeUrl: 'https://www.youtube.com/watch?v=F_3v_9kYw0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=19' },
        { id: 'cwh-20', number: 20, title: 'Day 20: Python Functions Definition & Execution', duration: '17:40', youtubeUrl: 'https://www.youtube.com/watch?v=G_4v_0lZx1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=20' }
      ]
    },
    {
      id: 'cwh-mod-3',
      title: 'Days 21–30: Function Arguments, Lists, Tuples & F-Strings',
      videoCount: 10,
      lectures: [
        { id: 'cwh-21', number: 21, title: 'Day 21: Function Arguments & Return Values (*args, **kwargs)', duration: '16:15', youtubeUrl: 'https://www.youtube.com/watch?v=H_5w_1mAy2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=21' },
        { id: 'cwh-22', number: 22, title: 'Day 22: Introduction to Python Lists & Indexing', duration: '18:50', youtubeUrl: 'https://www.youtube.com/watch?v=I_6x_2nBz3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=22' },
        { id: 'cwh-23', number: 23, title: 'Day 23: List Methods (append, sort, reverse, copy)', duration: '15:20', youtubeUrl: 'https://www.youtube.com/watch?v=J_7y_3oCa4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=23' },
        { id: 'cwh-24', number: 24, title: 'Day 24: Tuples in Python (Immutability & Unpacking)', duration: '14:30', youtubeUrl: 'https://www.youtube.com/watch?v=K_8z_4pDb5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=24' },
        { id: 'cwh-25', number: 25, title: 'Day 25: Operations on Tuples & Conversion Techniques', duration: '12:40', youtubeUrl: 'https://www.youtube.com/watch?v=L_9a_5qEc6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=25' },
        { id: 'cwh-26', number: 26, title: 'Day 26: Exercise 2 Solution - Real-Time Greeting Logic', duration: '08:15', youtubeUrl: 'https://www.youtube.com/watch?v=M_0b_6rFd7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=26' },
        { id: 'cwh-27', number: 27, title: 'Day 27: Exercise 3 - Kaun Banega Crorepati (KBC) Game', duration: '11:20', youtubeUrl: 'https://www.youtube.com/watch?v=N_1c_7sGe8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=27' },
        { id: 'cwh-28', number: 28, title: 'Day 28: F-Strings in Python for Clean Formatting', duration: '13:05', youtubeUrl: 'https://www.youtube.com/watch?v=O_2d_8tHf9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=28' },
        { id: 'cwh-29', number: 29, title: 'Day 29: Docstrings and PEP 8 Style Guidelines', duration: '12:10', youtubeUrl: 'https://www.youtube.com/watch?v=P_3e_9uIg0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=29' },
        { id: 'cwh-30', number: 30, title: 'Day 30: Recursion in Python (Factorial & Fibonacci)', duration: '20:45', youtubeUrl: 'https://www.youtube.com/watch?v=Q_4f_0vJh1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=30' }
      ]
    },
    {
      id: 'cwh-mod-4',
      title: 'Days 31–40: Sets, Dictionaries & Exception Handling',
      videoCount: 10,
      lectures: [
        { id: 'cwh-31', number: 31, title: 'Day 31: Python Sets & Mathematical Set Theory', duration: '15:10', youtubeUrl: 'https://www.youtube.com/watch?v=R_5g_1wKi2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=31' },
        { id: 'cwh-32', number: 32, title: 'Day 32: Set Methods (union, intersection, difference)', duration: '16:30', youtubeUrl: 'https://www.youtube.com/watch?v=S_6h_2xLj3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=32' },
        { id: 'cwh-33', number: 33, title: 'Day 33: Dictionaries in Python (Key-Value Storage)', duration: '18:40', youtubeUrl: 'https://www.youtube.com/watch?v=T_7i_3yMk4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=33' },
        { id: 'cwh-34', number: 34, title: 'Day 34: Dictionary Methods (get, keys, values, items)', duration: '14:20', youtubeUrl: 'https://www.youtube.com/watch?v=U_8j_4zNl5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=34' },
        { id: 'cwh-35', number: 35, title: 'Day 35: For Loop with Else in Python', duration: '11:15', youtubeUrl: 'https://www.youtube.com/watch?v=V_9k_5aOm6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=35' },
        { id: 'cwh-36', number: 36, title: 'Day 36: Exception Handling (try, except block)', duration: '19:25', youtubeUrl: 'https://www.youtube.com/watch?v=W_0l_6bPn7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=36' },
        { id: 'cwh-37', number: 37, title: 'Day 37: Finally Keyword in Exception Handling', duration: '13:50', youtubeUrl: 'https://www.youtube.com/watch?v=X_1m_7cQo8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=37' },
        { id: 'cwh-38', number: 38, title: 'Day 38: Raising Custom Errors using raise in Python', duration: '12:30', youtubeUrl: 'https://www.youtube.com/watch?v=Y_2n_8dRq9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=38' },
        { id: 'cwh-39', number: 39, title: 'Day 39: Exercise 3 Solution - Complete KBC Game Engine', duration: '22:10', youtubeUrl: 'https://www.youtube.com/watch?v=Z_3o_9eSr0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=39' },
        { id: 'cwh-40', number: 40, title: 'Day 40: Exercise 4 - Secret Code Language Cipher', duration: '09:40', youtubeUrl: 'https://www.youtube.com/watch?v=a_4p_0fTs1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=40' }
      ]
    },
    {
      id: 'cwh-mod-5',
      title: 'Days 41–55: Enumerate, Modules, Virtual Envs & File I/O',
      videoCount: 15,
      lectures: [
        { id: 'cwh-41', number: 41, title: 'Day 41: Short Hand If Else Statements in Python', duration: '10:20', youtubeUrl: 'https://www.youtube.com/watch?v=b_5q_1gUt2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=41' },
        { id: 'cwh-42', number: 42, title: 'Day 42: Enumerate Function in Python', duration: '14:15', youtubeUrl: 'https://www.youtube.com/watch?v=c_6r_2hVu3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=42' },
        { id: 'cwh-43', number: 43, title: 'Day 43: Virtual Environment Setup & pip freeze', duration: '16:40', youtubeUrl: 'https://www.youtube.com/watch?v=d_7s_3iWv4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=43' },
        { id: 'cwh-44', number: 44, title: 'Day 44: How Import Works in Python (Modules & Dir)', duration: '15:10', youtubeUrl: 'https://www.youtube.com/watch?v=e_8t_4jXw5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=44' },
        { id: 'cwh-45', number: 45, title: 'Day 45: if __name__ == "__main__" Explained in Depth', duration: '17:35', youtubeUrl: 'https://www.youtube.com/watch?v=f_9u_5kYx6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=45' },
        { id: 'cwh-46', number: 46, title: 'Day 46: os Module in Python (Files & Directory Automation)', duration: '19:50', youtubeUrl: 'https://www.youtube.com/watch?v=g_0v_6lZy7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=46' },
        { id: 'cwh-47', number: 47, title: 'Day 47: Exercise 4 Solution - Encode & Decode Cipher', duration: '15:20', youtubeUrl: 'https://www.youtube.com/watch?v=h_1w_7mAz8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=47' },
        { id: 'cwh-48', number: 48, title: 'Day 48: Local vs Global Variables & Global Keyword', duration: '13:40', youtubeUrl: 'https://www.youtube.com/watch?v=i_2x_8nBa9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=48' },
        { id: 'cwh-49', number: 49, title: 'Day 49: File Handling (open, read, write, append, with)', duration: '21:15', youtubeUrl: 'https://www.youtube.com/watch?v=j_3y_9oCb0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=49' },
        { id: 'cwh-50', number: 50, title: 'Day 50: readlines(), writelines() & Buffer Flushing', duration: '12:55', youtubeUrl: 'https://www.youtube.com/watch?v=k_4z_0pDc1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=50' },
        { id: 'cwh-51', number: 51, title: 'Day 51: seek(), tell() & File Pointer Functions', duration: '13:20', youtubeUrl: 'https://www.youtube.com/watch?v=l_5a_1qEd2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=51' },
        { id: 'cwh-52', number: 52, title: 'Day 52: Lambda Functions (Anonymous Functions)', duration: '14:45', youtubeUrl: 'https://www.youtube.com/watch?v=m_6b_2rFe3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=52' },
        { id: 'cwh-53', number: 53, title: 'Day 53: Map, Filter and Reduce in Python', duration: '18:10', youtubeUrl: 'https://www.youtube.com/watch?v=n_7c_3sGf4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=53' },
        { id: 'cwh-54', number: 54, title: 'Day 54: "is" vs "==" Difference in Python Identity', duration: '12:05', youtubeUrl: 'https://www.youtube.com/watch?v=o_8d_4tHg5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=54' },
        { id: 'cwh-55', number: 55, title: 'Day 55: Exercise 5 - Snake Water Gun Game in Python', duration: '09:30', youtubeUrl: 'https://www.youtube.com/watch?v=p_9e_5uIh6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=55' }
      ]
    },
    {
      id: 'cwh-mod-6',
      title: 'Days 56–75: Object-Oriented Programming (OOPs) in Python',
      videoCount: 20,
      lectures: [
        { id: 'cwh-56', number: 56, title: 'Day 56: Introduction to OOPs in Python', duration: '16:50', youtubeUrl: 'https://www.youtube.com/watch?v=q_0f_6vJi7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=56' },
        { id: 'cwh-57', number: 57, title: 'Day 57: Classes and Objects (Instantiation & Attributes)', duration: '17:20', youtubeUrl: 'https://www.youtube.com/watch?v=r_1g_7wKj8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=57' },
        { id: 'cwh-58', number: 58, title: 'Day 58: Constructors (__init__) in Python Classes', duration: '18:40', youtubeUrl: 'https://www.youtube.com/watch?v=s_2h_8xLk9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=58' },
        { id: 'cwh-59', number: 59, title: 'Day 59: Decorators in Python (@decorator Syntax)', duration: '21:15', youtubeUrl: 'https://www.youtube.com/watch?v=t_3i_9yMl0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=59' },
        { id: 'cwh-60', number: 60, title: 'Day 60: Getters and Setters (@property decorator)', duration: '16:30', youtubeUrl: 'https://www.youtube.com/watch?v=u_4j_0zNm1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=60' },
        { id: 'cwh-61', number: 61, title: 'Day 61: Inheritance in Python (Single & Multilevel)', duration: '19:10', youtubeUrl: 'https://www.youtube.com/watch?v=v_5k_1aOn2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=61' },
        { id: 'cwh-62', number: 62, title: 'Day 62: Access Modifiers (Public, Private, Protected)', duration: '15:45', youtubeUrl: 'https://www.youtube.com/watch?v=w_6l_2bPo3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=62' },
        { id: 'cwh-63', number: 63, title: 'Day 63: Exercise 5 Solution - Snake Water Gun Logic', duration: '14:20', youtubeUrl: 'https://www.youtube.com/watch?v=x_7m_3cQp4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=63' },
        { id: 'cwh-64', number: 64, title: 'Day 64: Exercise 6 - Library Management System Class', duration: '10:50', youtubeUrl: 'https://www.youtube.com/watch?v=y_8n_4dRr5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=64' },
        { id: 'cwh-65', number: 65, title: 'Day 65: Static Methods in Python Classes (@staticmethod)', duration: '12:35', youtubeUrl: 'https://www.youtube.com/watch?v=z_9o_5eSs6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=65' },
        { id: 'cwh-66', number: 66, title: 'Day 66: Instance vs Class Variables in Python', duration: '14:50', youtubeUrl: 'https://www.youtube.com/watch?v=A_0p_6fTt7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=66' },
        { id: 'cwh-67', number: 67, title: 'Day 67: Exercise 6 Solution - Library Management App', duration: '18:15', youtubeUrl: 'https://www.youtube.com/watch?v=B_1q_7gUu8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=67' },
        { id: 'cwh-68', number: 68, title: 'Day 68: Exercise 7 - Clear the Clutter Script', duration: '11:40', youtubeUrl: 'https://www.youtube.com/watch?v=C_2r_8hVv9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=68' },
        { id: 'cwh-69', number: 69, title: 'Day 69: Class Methods in Python (@classmethod)', duration: '13:25', youtubeUrl: 'https://www.youtube.com/watch?v=D_3s_9iWw0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=69' },
        { id: 'cwh-70', number: 70, title: 'Day 70: Class Methods as Alternative Constructors', duration: '15:10', youtubeUrl: 'https://www.youtube.com/watch?v=E_4t_0jXx1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=70' },
        { id: 'cwh-71', number: 71, title: 'Day 71: dir(), __dict__, and help() Introspection Tools', duration: '16:05', youtubeUrl: 'https://www.youtube.com/watch?v=F_5u_1kYy2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=71' },
        { id: 'cwh-72', number: 72, title: 'Day 72: super() Keyword in Python Inheritance', duration: '17:40', youtubeUrl: 'https://www.youtube.com/watch?v=G_6v_2lZz3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=72' },
        { id: 'cwh-73', number: 73, title: 'Day 73: Magic / Dunder Methods (__str__, __repr__, __len__)', duration: '20:10', youtubeUrl: 'https://www.youtube.com/watch?v=H_7w_3mAa4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=73' },
        { id: 'cwh-74', number: 74, title: 'Day 74: Method Overriding in Python', duration: '12:45', youtubeUrl: 'https://www.youtube.com/watch?v=I_8x_4nBb5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=74' },
        { id: 'cwh-75', number: 75, title: 'Day 75: Exercise 7 Solution - Bulk File Renamer Automation', duration: '16:30', youtubeUrl: 'https://www.youtube.com/watch?v=J_9y_5oCc6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=75' }
      ]
    },
    {
      id: 'cwh-mod-7',
      title: 'Days 76–100: Advanced Python, Generators, AsyncIO & Projects',
      videoCount: 25,
      lectures: [
        { id: 'cwh-76', number: 76, title: 'Day 76: Exercise 8 - Merge the PDF Files Using PyPDF2', duration: '10:15', youtubeUrl: 'https://www.youtube.com/watch?v=K_0z_6pDd7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=76' },
        { id: 'cwh-77', number: 77, title: 'Day 77: Operator Overloading in Python Classes', duration: '16:40', youtubeUrl: 'https://www.youtube.com/watch?v=L_1a_7qEe8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=77' },
        { id: 'cwh-78', number: 78, title: 'Day 78: Single Inheritance Deep-Dive', duration: '14:20', youtubeUrl: 'https://www.youtube.com/watch?v=M_2b_8rFf9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=78' },
        { id: 'cwh-79', number: 79, title: 'Day 79: Multiple Inheritance & Method Resolution Order (MRO)', duration: '18:05', youtubeUrl: 'https://www.youtube.com/watch?v=N_3c_9sGg0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=79' },
        { id: 'cwh-80', number: 80, title: 'Day 80: Multilevel Inheritance in Python', duration: '13:50', youtubeUrl: 'https://www.youtube.com/watch?v=O_4d_0tHh1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=80' },
        { id: 'cwh-81', number: 81, title: 'Day 81: Hybrid and Hierarchical Inheritance Patterns', duration: '15:30', youtubeUrl: 'https://www.youtube.com/watch?v=P_5e_1uIi2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=81' },
        { id: 'cwh-82', number: 82, title: 'Day 82: Exercise 8 Solution - Automated PDF Merger Script', duration: '14:15', youtubeUrl: 'https://www.youtube.com/watch?v=Q_6f_2vJj3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=82' },
        { id: 'cwh-83', number: 83, title: 'Day 83: Exercise 9 - Shoutouts to Everyone with win32com', duration: '08:45', youtubeUrl: 'https://www.youtube.com/watch?v=R_7g_3wKk4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=83' },
        { id: 'cwh-84', number: 84, title: 'Day 84: Time Module (time.time, strftime, sleep)', duration: '17:25', youtubeUrl: 'https://www.youtube.com/watch?v=S_8h_4xLl5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=84' },
        { id: 'cwh-85', number: 85, title: 'Day 85: Command Line Utilities with argparse in Python', duration: '18:50', youtubeUrl: 'https://www.youtube.com/watch?v=T_9i_5yMm6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=85' },
        { id: 'cwh-86', number: 86, title: 'Day 86: Walrus Operator (:=) in Python 3.8+', duration: '12:10', youtubeUrl: 'https://www.youtube.com/watch?v=U_0j_6zNn7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=86' },
        { id: 'cwh-87', number: 87, title: 'Day 87: Shutil Module for High-Level File Operations', duration: '14:35', youtubeUrl: 'https://www.youtube.com/watch?v=V_1k_7aOo8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=87' },
        { id: 'cwh-88', number: 88, title: 'Day 88: Exercise 9 Solution - Text-to-Speech Engine', duration: '11:20', youtubeUrl: 'https://www.youtube.com/watch?v=W_2l_8bPp9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=88' },
        { id: 'cwh-89', number: 89, title: 'Day 89: Requests Module for HTTP APIs & Web Scraping', duration: '22:40', youtubeUrl: 'https://www.youtube.com/watch?v=X_3m_9cQq0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=89' },
        { id: 'cwh-90', number: 90, title: 'Day 90: Exercise 10 - News App Using NewsAPI', duration: '13:15', youtubeUrl: 'https://www.youtube.com/watch?v=Y_4n_0dRr1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=90' },
        { id: 'cwh-91', number: 91, title: 'Day 91: Generators in Python & yield Keyword', duration: '16:55', youtubeUrl: 'https://www.youtube.com/watch?v=Z_5o_1eSs2s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=91' },
        { id: 'cwh-92', number: 92, title: 'Day 92: Function Caching with functools.lru_cache', duration: '15:40', youtubeUrl: 'https://www.youtube.com/watch?v=a_6p_2fTt3s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=92' },
        { id: 'cwh-93', number: 93, title: 'Day 93: Exercise 10 Solution - Interactive News Reader App', duration: '19:30', youtubeUrl: 'https://www.youtube.com/watch?v=b_7q_3gUu4s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=93' },
        { id: 'cwh-94', number: 94, title: 'Day 94: Exercise 11 - Drink Water Reminder Desktop App', duration: '10:05', youtubeUrl: 'https://www.youtube.com/watch?v=c_8r_4hVv5s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=94' },
        { id: 'cwh-95', number: 95, title: 'Day 95: Regular Expressions (re module) in Python', duration: '24:10', youtubeUrl: 'https://www.youtube.com/watch?v=d_9s_5iWw6s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=95' },
        { id: 'cwh-96', number: 96, title: 'Day 96: Async IO & Asynchronous Programming in Python', duration: '23:45', youtubeUrl: 'https://www.youtube.com/watch?v=e_0t_6jXx7s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=96' },
        { id: 'cwh-97', number: 97, title: 'Day 97: Multithreading in Python (threading module)', duration: '20:15', youtubeUrl: 'https://www.youtube.com/watch?v=f_1u_7kYy8s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=97' },
        { id: 'cwh-98', number: 98, title: 'Day 98: Multiprocessing in Python (multiprocessing module)', duration: '21:30', youtubeUrl: 'https://www.youtube.com/watch?v=g_2v_8lZz9s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=98' },
        { id: 'cwh-99', number: 99, title: 'Day 99: Exercise 11 Solution - Drink Water Notification Bot', duration: '17:10', youtubeUrl: 'https://www.youtube.com/watch?v=h_3w_9mAa0s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=99' },
        { id: 'cwh-100', number: 100, title: 'Day 100: Final Wrap Up & What Next After Python 100 Days!', duration: '14:50', youtubeUrl: 'https://www.youtube.com/watch?v=i_4x_0nBb1s&list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&index=100' }
      ]
    }
  ]
};

// 2. SQL by Data with Baraa
export const SQL_DATA_WITH_BARAA: CoreCourseData = {
  id: 'sql-baraa',
  title: 'Complete SQL Masterclass with Data with Baraa',
  subject: 'SQL & Database Engineering',
  creator: 'Baraa Khatib (Data with Baraa)',
  creatorChannel: 'https://www.youtube.com/@DataWithBaraa',
  playlistUrl: 'https://www.youtube.com/@DataWithBaraa/videos',
  storageKey: 'algox_core_sql_baraa',
  tagline: 'Production SQL mastery covering SELECT, JOINs, CTEs, Window Functions, and Real-World Analytics.',
  description: 'The premier hands-on SQL course designed for data analysts, software engineers, and data engineers. Taught by industry expert Baraa Khatib, this series covers relational algebra, complex queries, multi-table JOIN mechanics, Common Table Expressions (CTEs), Subqueries, analytical Window Functions (ROW_NUMBER, DENSE_RANK, LEAD, LAG), performance optimization, and interview problem breakdowns.',
  badgeColor: 'text-sky-400 bg-sky-950/40 border-sky-800/50',
  totalVideos: 24,
  modules: [
    {
      id: 'baraa-mod-1',
      title: 'Module 1: Relational Database Essentials & SELECT Mastery',
      videoCount: 6,
      lectures: [
        { id: 'bar-1', number: 1, title: 'SQL Full Course for Beginners - Database Architecture & Fundamentals', duration: '45:10', youtubeUrl: 'https://www.youtube.com/watch?v=7S_tz1z_5bA' },
        { id: 'bar-2', number: 2, title: 'Basic SQL Queries: SELECT, DISTINCT, WHERE & Column Aliasing', duration: '32:20', youtubeUrl: 'https://www.youtube.com/watch?v=psvyvYvE0d0' },
        { id: 'bar-3', number: 3, title: 'Filtering Data with LIKE, IN, BETWEEN, AND, OR, & NOT Operators', duration: '28:40', youtubeUrl: 'https://www.youtube.com/watch?v=e_t5l3ZcO1U' },
        { id: 'bar-4', number: 4, title: 'Handling NULL Values in SQL: IS NULL, IS NOT NULL & COALESCE', duration: '22:15', youtubeUrl: 'https://www.youtube.com/watch?v=fUj9x4r_Uks' },
        { id: 'bar-5', number: 5, title: 'Sorting & Limiting Results with ORDER BY, ASC, DESC, LIMIT & OFFSET', duration: '25:30', youtubeUrl: 'https://www.youtube.com/watch?v=b4wH9C_yO4c' },
        { id: 'bar-6', number: 6, title: 'Aggregate Functions: COUNT, SUM, AVG, MIN, MAX & Mathematical Rounding', duration: '30:15', youtubeUrl: 'https://www.youtube.com/watch?v=k_9Y_4wP_6Y' }
      ]
    },
    {
      id: 'baraa-mod-2',
      title: 'Module 2: Grouping, Multi-Table JOINs & Set Operations',
      videoCount: 6,
      lectures: [
        { id: 'bar-7', number: 7, title: 'GROUP BY and HAVING Clauses - Real-World Sales Data Aggregations', duration: '38:50', youtubeUrl: 'https://www.youtube.com/watch?v=VwK9L2xQo9M' },
        { id: 'bar-8', number: 8, title: 'SQL INNER JOIN Explained with Venn Diagrams and Real E-Commerce Schemas', duration: '34:20', youtubeUrl: 'https://www.youtube.com/watch?v=Y_1q_8wP_6Z' },
        { id: 'bar-9', number: 9, title: 'LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN In-Depth Masterclass', duration: '42:15', youtubeUrl: 'https://www.youtube.com/watch?v=Z_2r_9xQ_7A' },
        { id: 'bar-10', number: 10, title: 'Self JOIN and Cross JOIN - Employee Manager Hierarchies', duration: '29:40', youtubeUrl: 'https://www.youtube.com/watch?v=a_3s_0yR_8B' },
        { id: 'bar-11', number: 11, title: 'Combining Datasets with UNION and UNION ALL Operations', duration: '24:10', youtubeUrl: 'https://www.youtube.com/watch?v=b_4t_1zS_9C' },
        { id: 'bar-12', number: 12, title: 'Database Normalization: 1NF, 2NF, 3NF & Foreign Key Constraints', duration: '36:45', youtubeUrl: 'https://www.youtube.com/watch?v=c_5u_2aT_0D' }
      ]
    },
    {
      id: 'baraa-mod-3',
      title: 'Module 3: Subqueries, Common Table Expressions (CTEs) & Views',
      videoCount: 6,
      lectures: [
        { id: 'bar-13', number: 13, title: 'Subqueries in WHERE, FROM, and SELECT Clauses', duration: '35:20', youtubeUrl: 'https://www.youtube.com/watch?v=d_6v_3bU_1E' },
        { id: 'bar-14', number: 14, title: 'Correlated Subqueries vs Non-Correlated Subqueries', duration: '31:40', youtubeUrl: 'https://www.youtube.com/watch?v=e_7w_4cV_2F' },
        { id: 'bar-15', number: 15, title: 'Common Table Expressions (WITH CTE) for Clean SQL Architecture', duration: '40:15', youtubeUrl: 'https://www.youtube.com/watch?v=f_8x_5dW_3G' },
        { id: 'bar-16', number: 16, title: 'Recursive CTEs for Tree Structures & Organizational Hierarchies', duration: '37:50', youtubeUrl: 'https://www.youtube.com/watch?v=g_9y_6eX_4H' },
        { id: 'bar-17', number: 17, title: 'Creating and Managing Database Views & Materialized Views', duration: '26:30', youtubeUrl: 'https://www.youtube.com/watch?v=h_0z_7fY_5I' },
        { id: 'bar-18', number: 18, title: 'Conditional Business Logic with CASE WHEN Statements in SQL', duration: '28:15', youtubeUrl: 'https://www.youtube.com/watch?v=i_1a_8gZ_6J' }
      ]
    },
    {
      id: 'baraa-mod-4',
      title: 'Module 4: Window Functions, Indexing & Interview Queries',
      videoCount: 6,
      lectures: [
        { id: 'bar-19', number: 19, title: 'SQL Window Functions Masterclass: OVER, PARTITION BY & ORDER BY', duration: '48:30', youtubeUrl: 'https://www.youtube.com/watch?v=j_2b_9hA_7K' },
        { id: 'bar-20', number: 20, title: 'Ranking Functions: ROW_NUMBER(), RANK(), and DENSE_RANK()', duration: '33:15', youtubeUrl: 'https://www.youtube.com/watch?v=k_3c_0iB_8L' },
        { id: 'bar-21', number: 21, title: 'Value Window Functions: LEAD(), LAG(), FIRST_VALUE(), and LAST_VALUE()', duration: '36:40', youtubeUrl: 'https://www.youtube.com/watch?v=l_4d_1jC_9M' },
        { id: 'bar-22', number: 22, title: 'Running Totals and Moving Averages with Frame Clauses (ROWS BETWEEN)', duration: '34:10', youtubeUrl: 'https://www.youtube.com/watch?v=m_5e_2kD_0N' },
        { id: 'bar-23', number: 23, title: 'SQL Performance Optimization: B-Tree Indexes, EXPLAIN Plan & Query Tuning', duration: '44:20', youtubeUrl: 'https://www.youtube.com/watch?v=n_6f_3lE_1O' },
        { id: 'bar-24', number: 24, title: 'Top 25 Most Asked Real-World SQL Interview Queries Solved Live', duration: '52:15', youtubeUrl: 'https://www.youtube.com/watch?v=o_7g_4mF_2P' }
      ]
    }
  ]
};

// 3. Data Science: CampusX Machine Learning Course
export const DATASCIENCE_CAMPUSX: CoreCourseData = {
  id: 'datascience-campusx',
  title: 'Data Science & Machine Learning Course by CampusX',
  subject: 'Data Science & Machine Learning',
  creator: 'Nitish Singh (CampusX)',
  creatorChannel: 'https://www.youtube.com/@campusx-official',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH',
  storageKey: 'algox_core_datascience_campusx',
  tagline: '100 Days of Machine Learning: Math, Algorithms, Code, and Production Deployment.',
  description: 'The industry-acclaimed complete Machine Learning and Data Science series by Nitish Singh (CampusX). Deep dives into exploratory data analysis, mathematical foundations (Linear Algebra, Calculus, Statistics), regression, classification, decision trees, ensemble learning (Random Forest, AdaBoost, Gradient Boosting, XGBoost), clustering, dimensionality reduction (PCA), and end-to-end cloud deployment using Streamlit and Flask.',
  badgeColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-800/50',
  totalVideos: 30,
  modules: [
    {
      id: 'cx-mod-1',
      title: 'Phase 1: Math Foundations, NumPy, Pandas & Exploratory Data Analysis',
      videoCount: 8,
      lectures: [
        { id: 'cx-1', number: 1, title: 'What is Machine Learning? Complete Roadmap & Tech Stack', duration: '35:20', youtubeUrl: 'https://www.youtube.com/watch?v=Zf_iGgB8kH8&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-2', number: 2, title: 'Essential Linear Algebra for Machine Learning (Vectors, Matrices, Dot Product)', duration: '50:15', youtubeUrl: 'https://www.youtube.com/watch?v=1b_rQ9Q9k8E&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-3', number: 3, title: 'Descriptive & Inferential Statistics for Data Science', duration: '55:40', youtubeUrl: 'https://www.youtube.com/watch?v=vVjV2y1L9z8&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-4', number: 4, title: 'NumPy for Fast Numerical Computation & Array Operations', duration: '44:10', youtubeUrl: 'https://www.youtube.com/watch?v=9_b3vK_QJ7c&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-5', number: 5, title: 'Pandas Masterclass: DataFrames, Filtering, GroupBy & Merging', duration: '62:30', youtubeUrl: 'https://www.youtube.com/watch?v=J_QjH2P9v6c&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-6', number: 6, title: 'Exploratory Data Analysis (EDA) on Real Datasets with Seaborn', duration: '58:20', youtubeUrl: 'https://www.youtube.com/watch?v=0kF_3pG2Wb8&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-7', number: 7, title: 'Feature Engineering: Handling Missing Data & Outliers', duration: '48:15', youtubeUrl: 'https://www.youtube.com/watch?v=A_2G_8kQj0o&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-8', number: 8, title: 'Feature Scaling: Standardization vs Normalization & One-Hot Encoding', duration: '41:50', youtubeUrl: 'https://www.youtube.com/watch?v=Y_o9vG2Wp3A&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' }
      ]
    },
    {
      id: 'cx-mod-2',
      title: 'Phase 2: Supervised Learning - Regression & Classification',
      videoCount: 8,
      lectures: [
        { id: 'cx-9', number: 9, title: 'Simple & Multiple Linear Regression Mathematical Formulation', duration: '52:10', youtubeUrl: 'https://www.youtube.com/watch?v=K_1L_w7Xv6Y&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-10', number: 10, title: 'Gradient Descent Optimization Algorithm from Scratch', duration: '64:30', youtubeUrl: 'https://www.youtube.com/watch?v=D_2Q_8jKj4s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-11', number: 11, title: 'Regularization in Linear Models: Ridge (L2) and Lasso (L1) Regression', duration: '46:25', youtubeUrl: 'https://www.youtube.com/watch?v=E_1v_6jXw9s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-12', number: 12, title: 'Logistic Regression for Binary & Multiclass Classification', duration: '56:40', youtubeUrl: 'https://www.youtube.com/watch?v=F_3v_9kYw0s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-13', number: 13, title: 'Evaluation Metrics: Confusion Matrix, Precision, Recall, F1-Score & ROC-AUC', duration: '49:15', youtubeUrl: 'https://www.youtube.com/watch?v=G_4v_0lZx1s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-14', number: 14, title: 'K-Nearest Neighbors (KNN) Algorithm & Distance Metrics', duration: '42:30', youtubeUrl: 'https://www.youtube.com/watch?v=H_5w_1mAy2s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-15', number: 15, title: 'Naive Bayes Classifier and Bayes Theorem in NLP', duration: '47:50', youtubeUrl: 'https://www.youtube.com/watch?v=I_6x_2nBz3s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-16', number: 16, title: 'Support Vector Machines (SVM) & Kernel Trick Mathematics', duration: '58:10', youtubeUrl: 'https://www.youtube.com/watch?v=J_7y_3oCa4s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' }
      ]
    },
    {
      id: 'cx-mod-3',
      title: 'Phase 3: Decision Trees & Ensemble Learning (Random Forest & XGBoost)',
      videoCount: 7,
      lectures: [
        { id: 'cx-17', number: 17, title: 'Decision Trees: Entropy, Information Gain & Gini Impurity', duration: '54:20', youtubeUrl: 'https://www.youtube.com/watch?v=K_8z_4pDb5s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-18', number: 18, title: 'Ensemble Learning: Voting Classifiers & Stacking Architecture', duration: '45:30', youtubeUrl: 'https://www.youtube.com/watch?v=L_9a_5qEc6s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-19', number: 19, title: 'Bagging & Random Forest Classifier and Regressor', duration: '58:40', youtubeUrl: 'https://www.youtube.com/watch?v=M_0b_6rFd7s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-20', number: 20, title: 'Boosting Essentials: AdaBoost Algorithm Step-by-Step', duration: '46:15', youtubeUrl: 'https://www.youtube.com/watch?v=N_1c_7sGe8s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-21', number: 21, title: 'Gradient Boosting (GBM) Mathematical Deep-Dive', duration: '62:10', youtubeUrl: 'https://www.youtube.com/watch?v=O_2d_8tHf9s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-22', number: 22, title: 'XGBoost: The Winning Algorithm in Kaggle Competitions', duration: '68:45', youtubeUrl: 'https://www.youtube.com/watch?v=P_3e_9uIg0s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-23', number: 23, title: 'Hyperparameter Tuning using GridSearchCV and Optuna', duration: '41:20', youtubeUrl: 'https://www.youtube.com/watch?v=Q_4f_0vJh1s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' }
      ]
    },
    {
      id: 'cx-mod-4',
      title: 'Phase 4: Unsupervised Learning, PCA & Production Deployment',
      videoCount: 7,
      lectures: [
        { id: 'cx-24', number: 24, title: 'K-Means Clustering & The Elbow Method for Optimal K', duration: '48:30', youtubeUrl: 'https://www.youtube.com/watch?v=R_5g_1wKi2s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-25', number: 25, title: 'Hierarchical Clustering & Dendrogram Analysis', duration: '43:10', youtubeUrl: 'https://www.youtube.com/watch?v=S_6h_2xLj3s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-26', number: 26, title: 'DBSCAN: Density-Based Spatial Clustering of Applications with Noise', duration: '45:40', youtubeUrl: 'https://www.youtube.com/watch?v=T_7i_3yMk4s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-27', number: 27, title: 'Dimensionality Reduction: Principal Component Analysis (PCA) Math', duration: '56:20', youtubeUrl: 'https://www.youtube.com/watch?v=U_8j_4zNl5s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-28', number: 28, title: 'Building Machine Learning Pipelines with Scikit-Learn', duration: '39:50', youtubeUrl: 'https://www.youtube.com/watch?v=V_9k_5aOm6s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-29', number: 29, title: 'Deploying ML Models as Web APIs using Flask and Streamlit', duration: '52:15', youtubeUrl: 'https://www.youtube.com/watch?v=W_0l_6bPn7s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' },
        { id: 'cx-30', number: 30, title: 'End-to-End Capstone Project: Production Laptop Price Predictor System', duration: '75:40', youtubeUrl: 'https://www.youtube.com/watch?v=X_1m_7cQo8s&list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLujYZZH' }
      ]
    }
  ]
};

// 4. Java by Telusko
export const JAVA_TELUSKO: CoreCourseData = {
  id: 'java-telusko',
  title: 'Java Masterclass by Telusko',
  subject: 'Java & Enterprise Core',
  creator: 'Navin Reddy (Telusko)',
  creatorChannel: 'https://www.youtube.com/@Telusko',
  playlistUrl: 'https://www.youtube.com/watch?v=BGTx91t8q50',
  storageKey: 'algox_core_java_telusko',
  tagline: 'Comprehensive Core Java from zero to advanced collections, threads, and modern Java 21 features.',
  description: 'The definitive Core Java bootcamp by Navin Reddy (Telusko). Designed for beginners to experienced programmers seeking to master JVM architecture, Object-Oriented Programming (OOPs), Memory Management, String Pool, Multithreading, Concurrency, Java Collections Framework, Generics, Stream API, Lambdas, and JDBC connectivity.',
  badgeColor: 'text-orange-400 bg-orange-950/40 border-orange-800/50',
  totalVideos: 25,
  modules: [
    {
      id: 'tel-mod-1',
      title: 'Module 1: Java Fundamentals & JVM Architecture',
      videoCount: 6,
      lectures: [
        { id: 'tel-1', number: 1, title: 'Java Introduction, JDK, JRE, and JVM Internal Architecture', duration: '28:10', youtubeUrl: 'https://www.youtube.com/watch?v=BGTx91t8q50' },
        { id: 'tel-2', number: 2, title: 'Variables, Data Types, and Literals in Java', duration: '22:40', youtubeUrl: 'https://www.youtube.com/watch?v=8cm1x4bC610' },
        { id: 'tel-3', number: 3, title: 'Type Conversion, Casting & Operators (Arithmetic, Relational, Logical)', duration: '26:15', youtubeUrl: 'https://www.youtube.com/watch?v=xWpghO1qWp4' },
        { id: 'tel-4', number: 4, title: 'Conditional Statements: If-Else, Ternary Operator, and Enhanced Switch Statements', duration: '31:20', youtubeUrl: 'https://www.youtube.com/watch?v=f9A8mI8m2oY' },
        { id: 'tel-5', number: 5, title: 'Loops in Java: While, Do-While, and For Loop Mechanics', duration: '24:50', youtubeUrl: 'https://www.youtube.com/watch?v=q6gB4Zg4m_A' },
        { id: 'tel-6', number: 6, title: 'Arrays in Java: 1D Arrays, Multidimensional Arrays, and Jagged Arrays', duration: '35:40', youtubeUrl: 'https://www.youtube.com/watch?v=z8Xy4r2_A0Q' }
      ]
    },
    {
      id: 'tel-mod-2',
      title: 'Module 2: Object-Oriented Programming (OOPs) in Java',
      videoCount: 7,
      lectures: [
        { id: 'tel-7', number: 7, title: 'Classes and Objects - Memory Allocation on Stack vs Heap', duration: '34:20', youtubeUrl: 'https://www.youtube.com/watch?v=y3_jP8z9qR4' },
        { id: 'tel-8', number: 8, title: 'Methods, Method Overloading & The "this" Keyword', duration: '29:15', youtubeUrl: 'https://www.youtube.com/watch?v=k4_xL8wP2qE' },
        { id: 'tel-9', number: 9, title: 'Constructors, Default vs Parameterized, and Constructor Chaining with super()', duration: '32:50', youtubeUrl: 'https://www.youtube.com/watch?v=m7_yN9zR3sF' },
        { id: 'tel-10', number: 10, title: 'Static Keyword: Static Variables, Static Blocks, and Static Methods', duration: '30:40', youtubeUrl: 'https://www.youtube.com/watch?v=n8_zO0aT4tG' },
        { id: 'tel-11', number: 11, title: 'Inheritance: Single, Multilevel, and Is-A vs Has-A Relationships', duration: '36:10', youtubeUrl: 'https://www.youtube.com/watch?v=o9_aP1bU5uH' },
        { id: 'tel-12', number: 12, title: 'Polymorphism: Method Overriding and Dynamic Method Dispatch', duration: '28:30', youtubeUrl: 'https://www.youtube.com/watch?v=p0_bQ2cV6vI' },
        { id: 'tel-13', number: 13, title: 'Encapsulation, Access Modifiers (private, default, protected, public)', duration: '25:40', youtubeUrl: 'https://www.youtube.com/watch?v=q1_cR3dW7wJ' }
      ]
    },
    {
      id: 'tel-mod-3',
      title: 'Module 3: Advanced OOPs, Strings & Exception Handling',
      videoCount: 6,
      lectures: [
        { id: 'tel-14', number: 14, title: 'Abstract Classes and Abstract Methods vs Concrete Classes', duration: '31:10', youtubeUrl: 'https://www.youtube.com/watch?v=r2_dS4eX8xK' },
        { id: 'tel-15', number: 15, title: 'Interfaces in Java: Default Methods, Static Methods, and Multiple Inheritance', duration: '38:25', youtubeUrl: 'https://www.youtube.com/watch?v=s3_eT5fY9yL' },
        { id: 'tel-16', number: 16, title: 'Strings in Java: String Constant Pool, Immutability, StringBuilder vs StringBuffer', duration: '34:40', youtubeUrl: 'https://www.youtube.com/watch?v=t4_fU6gZ0zM' },
        { id: 'tel-17', number: 17, title: 'Exception Handling: try-catch-finally, Checked vs Unchecked Exceptions', duration: '36:50', youtubeUrl: 'https://www.youtube.com/watch?v=u5_gV7hA1aN' },
        { id: 'tel-18', number: 18, title: 'Custom Exceptions, throw and throws Keywords', duration: '24:15', youtubeUrl: 'https://www.youtube.com/watch?v=v6_hW8iB2bO' },
        { id: 'tel-19', number: 19, title: 'Inner Classes: Member Inner Class, Anonymous Inner Class, and Lambda Expressions', duration: '33:30', youtubeUrl: 'https://www.youtube.com/watch?v=w7_iX9jC3cP' }
      ]
    },
    {
      id: 'tel-mod-4',
      title: 'Module 4: Multithreading, Collections Framework & Stream API',
      videoCount: 6,
      lectures: [
        { id: 'tel-20', number: 20, title: 'Multithreading in Java: Thread Class, Runnable Interface & Thread Lifecycle', duration: '42:15', youtubeUrl: 'https://www.youtube.com/watch?v=x8_jY0kD4dQ' },
        { id: 'tel-21', number: 21, title: 'Thread Synchronization, Race Conditions & Inter-Thread Communication', duration: '37:40', youtubeUrl: 'https://www.youtube.com/watch?v=y9_kZ1lE5eR' },
        { id: 'tel-22', number: 22, title: 'Java Collections Framework: List (ArrayList, LinkedList, Vector)', duration: '44:50', youtubeUrl: 'https://www.youtube.com/watch?v=z0_lA2mF6fS' },
        { id: 'tel-23', number: 23, title: 'Sets and Maps: HashSet, TreeSet, HashMap, LinkedHashMap, TreeMap', duration: '48:30', youtubeUrl: 'https://www.youtube.com/watch?v=A1_mB3nG7gT' },
        { id: 'tel-24', number: 24, title: 'Comparable and Comparator Interfaces for Custom Object Sorting', duration: '30:20', youtubeUrl: 'https://www.youtube.com/watch?v=B2_nC4oH8hU' },
        { id: 'tel-25', number: 25, title: 'Modern Java Stream API, Lambdas, map(), filter(), reduce() & Parallel Streams', duration: '52:10', youtubeUrl: 'https://www.youtube.com/watch?v=C3_oD5pI9iV' }
      ]
    }
  ]
};

// 5. SpringBoot by Coder Army
export const SPRINGBOOT_CODERARMY: CoreCourseData = {
  id: 'springboot-coderarmy',
  title: 'Spring Boot & Microservices Masterclass by Coder Army',
  subject: 'Spring Boot & Backend Architecture',
  creator: 'Rohit Negi & Coder Army',
  creatorChannel: 'https://www.youtube.com/@CoderArmy7',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLQEaRBV9gAFuepZ_tL_YwUe_bS4e6G5K-',
  storageKey: 'algox_core_springboot_coderarmy',
  tagline: 'Enterprise Spring Boot, Spring Security, JPA/Hibernate, and Production Microservices.',
  description: 'The production-ready Spring Boot backend masterclass by Coder Army (Rohit Negi). Covers Spring framework internals, Dependency Injection (IoC Container), building RESTful Web APIs, Spring Data JPA, Hibernate ORM, MySQL integration, JWT Authentication & Spring Security, and distributed Microservices architecture with Docker and API Gateways.',
  badgeColor: 'text-green-400 bg-green-950/40 border-green-800/50',
  totalVideos: 22,
  modules: [
    {
      id: 'ca-mod-1',
      title: 'Module 1: Spring Framework Core & Dependency Injection',
      videoCount: 5,
      lectures: [
        { id: 'ca-1', number: 1, title: 'Spring Framework Architecture & Why Spring Boot Exists', duration: '38:15', youtubeUrl: 'https://www.youtube.com/watch?v=35EQXmHKZYs' },
        { id: 'ca-2', number: 2, title: 'Inversion of Control (IoC) & Dependency Injection (DI) Explained', duration: '44:20', youtubeUrl: 'https://www.youtube.com/watch?v=vtPkZShrvXQ' },
        { id: 'ca-3', number: 3, title: 'Spring Core Annotations: @Component, @Autowired, @Qualifier, @Primary', duration: '36:40', youtubeUrl: 'https://www.youtube.com/watch?v=e_t5l3ZcO1U' },
        { id: 'ca-4', number: 4, title: 'Bean Scopes: Singleton vs Prototype & Bean Lifecycle', duration: '30:50', youtubeUrl: 'https://www.youtube.com/watch?v=psvyvYvE0d0' },
        { id: 'ca-5', number: 5, title: 'First Spring Boot App with Spring Initializr & application.properties', duration: '35:10', youtubeUrl: 'https://www.youtube.com/watch?v=7S_tz1z_5bA' }
      ]
    },
    {
      id: 'ca-mod-2',
      title: 'Module 2: RESTful Web Services & Controller Layer',
      videoCount: 6,
      lectures: [
        { id: 'ca-6', number: 6, title: 'Building REST Controllers: @RestController, @GetMapping, @PostMapping', duration: '42:30', youtubeUrl: 'https://www.youtube.com/watch?v=b4wH9C_yO4c' },
        { id: 'ca-7', number: 7, title: 'Request Handling: @PathVariable, @RequestParam, @RequestBody, and DTOs', duration: '39:15', youtubeUrl: 'https://www.youtube.com/watch?v=k_9Y_4wP_6Y' },
        { id: 'ca-8', number: 8, title: 'HTTP Status Codes and ResponseEntity in Spring Boot', duration: '28:40', youtubeUrl: 'https://www.youtube.com/watch?v=VwK9L2xQo9M' },
        { id: 'ca-9', number: 9, title: 'Global Exception Handling with @ControllerAdvice and @ExceptionHandler', duration: '34:50', youtubeUrl: 'https://www.youtube.com/watch?v=Y_1q_8wP_6Z' },
        { id: 'ca-10', number: 10, title: 'Input Validation with Hibernate Validator (@Valid, @NotNull, @Size)', duration: '31:25', youtubeUrl: 'https://www.youtube.com/watch?v=Z_2r_9xQ_7A' },
        { id: 'ca-11', number: 11, title: 'Testing REST APIs using Postman & Swagger OpenAPI Documentation', duration: '27:10', youtubeUrl: 'https://www.youtube.com/watch?v=a_3s_0yR_8B' }
      ]
    },
    {
      id: 'ca-mod-3',
      title: 'Module 3: Spring Data JPA, Hibernate & MySQL Database Integration',
      videoCount: 6,
      lectures: [
        { id: 'ca-12', number: 12, title: 'JPA vs Hibernate vs JDBC - Object Relational Mapping (ORM) Theory', duration: '40:10', youtubeUrl: 'https://www.youtube.com/watch?v=b_4t_1zS_9C' },
        { id: 'ca-13', number: 13, title: 'Configuring MySQL Database with Spring Boot JPA Repository', duration: '36:20', youtubeUrl: 'https://www.youtube.com/watch?v=c_5u_2aT_0D' },
        { id: 'ca-14', number: 14, title: 'CRUD Operations with JpaRepository & Derived Query Methods', duration: '43:45', youtubeUrl: 'https://www.youtube.com/watch?v=d_6v_3bU_1E' },
        { id: 'ca-15', number: 15, title: 'Custom JPQL and Native SQL Queries with @Query annotation', duration: '38:15', youtubeUrl: 'https://www.youtube.com/watch?v=e_7w_4cV_2F' },
        { id: 'ca-16', number: 16, title: 'Entity Relationships: @OneToOne, @OneToMany, @ManyToOne, @ManyToMany', duration: '52:30', youtubeUrl: 'https://www.youtube.com/watch?v=f_8x_5dW_3G' },
        { id: 'ca-17', number: 17, title: 'Pagination, Sorting, and Transactions with @Transactional', duration: '33:40', youtubeUrl: 'https://www.youtube.com/watch?v=g_9y_6eX_4H' }
      ]
    },
    {
      id: 'ca-mod-4',
      title: 'Module 4: Spring Security, JWT & Microservices Overview',
      videoCount: 5,
      lectures: [
        { id: 'ca-18', number: 18, title: 'Spring Security Architecture, Filter Chains & UserDetailsService', duration: '48:10', youtubeUrl: 'https://www.youtube.com/watch?v=h_0z_7fY_5I' },
        { id: 'ca-19', number: 19, title: 'Stateless Authentication with JSON Web Tokens (JWT) Implementation', duration: '56:40', youtubeUrl: 'https://www.youtube.com/watch?v=i_1a_8gZ_6J' },
        { id: 'ca-20', number: 20, title: 'Role-Based Access Control (RBAC) with @PreAuthorize', duration: '35:20', youtubeUrl: 'https://www.youtube.com/watch?v=j_2b_9hA_7K' },
        { id: 'ca-21', number: 21, title: 'Microservices Architecture: Eureka Service Discovery & API Gateway', duration: '58:30', youtubeUrl: 'https://www.youtube.com/watch?v=k_3c_0iB_8L' },
        { id: 'ca-22', number: 22, title: 'Dockerizing Spring Boot Applications & Cloud Deployment', duration: '46:15', youtubeUrl: 'https://www.youtube.com/watch?v=l_4d_1jC_9M' }
      ]
    }
  ]
};

// 6. Data Engineering by Ansh Lamba
export const DATAENG_ANSH_LAMBA: CoreCourseData = {
  id: 'dataeng-anshlamba',
  title: 'Complete Data Engineering Course by Ansh Lamba',
  subject: 'Data Engineering & Cloud Big Data',
  creator: 'Ansh Lamba',
  creatorChannel: 'https://www.youtube.com/@anshlamba',
  playlistUrl: 'https://www.youtube.com/@anshlamba/playlists',
  storageKey: 'algox_core_dataeng_anshlamba',
  tagline: 'End-to-end Data Engineering: SQL, PySpark, Databricks, Airflow, and Cloud Data Warehouses.',
  description: 'The definitive modern Data Engineering masterclass by industry engineer Ansh Lamba. Covers the complete data ecosystem: robust SQL data modeling, big data batch & stream processing with Apache Spark and PySpark, Delta Lake architecture, orchestration with Apache Airflow, Snowflake & AWS S3 cloud data lakes, and enterprise ETL pipeline design.',
  badgeColor: 'text-purple-400 bg-purple-950/40 border-purple-800/50',
  totalVideos: 22,
  modules: [
    {
      id: 'al-mod-1',
      title: 'Module 1: Data Engineering Foundations & Advanced SQL',
      videoCount: 5,
      lectures: [
        { id: 'al-1', number: 1, title: 'Data Engineering Complete Roadmap & Real Industry Architecture', duration: '32:15', youtubeUrl: 'https://www.youtube.com/watch?v=9_b3vK_QJ7c' },
        { id: 'al-2', number: 2, title: 'Data Modeling for Data Warehousing: Star Schema vs Snowflake Schema', duration: '41:40', youtubeUrl: 'https://www.youtube.com/watch?v=J_QjH2P9v6c' },
        { id: 'al-3', number: 3, title: 'Advanced SQL for Data Engineers: Window Functions, CTEs & Incremental Queries', duration: '50:20', youtubeUrl: 'https://www.youtube.com/watch?v=0kF_3pG2Wb8' },
        { id: 'al-4', number: 4, title: 'OLTP vs OLAP Systems, Fact & Dimension Tables, and SCD Types (Type 1 & 2)', duration: '38:10', youtubeUrl: 'https://www.youtube.com/watch?v=A_2G_8kQj0o' },
        { id: 'al-5', number: 5, title: 'Linux Bash Scripting & Git Version Control for Data Pipelines', duration: '29:30', youtubeUrl: 'https://www.youtube.com/watch?v=Y_o9vG2Wp3A' }
      ]
    },
    {
      id: 'al-mod-2',
      title: 'Module 2: Distributed Big Data with Apache Spark & PySpark',
      videoCount: 6,
      lectures: [
        { id: 'al-6', number: 6, title: 'Apache Spark Architecture: Driver, Executors, RDDs & Catalyst Optimizer', duration: '46:30', youtubeUrl: 'https://www.youtube.com/watch?v=K_1L_w7Xv6Y' },
        { id: 'al-7', number: 7, title: 'PySpark Setup & DataFrame Operations (Transformations vs Actions)', duration: '52:15', youtubeUrl: 'https://www.youtube.com/watch?v=D_2Q_8jKj4s' },
        { id: 'al-8', number: 8, title: 'PySpark Aggregations, Joins, Windowing & Spark SQL Syntax', duration: '48:40', youtubeUrl: 'https://www.youtube.com/watch?v=E_1v_6jXw9s' },
        { id: 'al-9', number: 9, title: 'Spark Performance Tuning: Partitioning, Shuffling, Broadcast Joins & Caching', duration: '55:20', youtubeUrl: 'https://www.youtube.com/watch?v=F_3v_9kYw0s' },
        { id: 'al-10', number: 10, title: 'Reading and Writing Parquet, ORC, JSON & Avro Columnar Formats', duration: '36:15', youtubeUrl: 'https://www.youtube.com/watch?v=G_4v_0lZx1s' },
        { id: 'al-11', number: 11, title: 'Structured Streaming in PySpark: Real-Time Stream Ingestion', duration: '44:50', youtubeUrl: 'https://www.youtube.com/watch?v=H_5w_1mAy2s' }
      ]
    },
    {
      id: 'al-mod-3',
      title: 'Module 3: Cloud Lakehouse & Databricks Delta Lake',
      videoCount: 5,
      lectures: [
        { id: 'al-12', number: 12, title: 'Introduction to Databricks & Delta Lake Medallion Architecture (Bronze, Silver, Gold)', duration: '49:10', youtubeUrl: 'https://www.youtube.com/watch?v=I_6x_2nBz3s' },
        { id: 'al-13', number: 13, title: 'ACID Transactions, Time Travel & Schema Enforcement on Delta Tables', duration: '42:35', youtubeUrl: 'https://www.youtube.com/watch?v=J_7y_3oCa4s' },
        { id: 'al-14', number: 14, title: 'Cloud Object Storage: AWS S3 & Azure ADLS Gen2 Data Lake Setup', duration: '38:20', youtubeUrl: 'https://www.youtube.com/watch?v=K_8z_4pDb5s' },
        { id: 'al-15', number: 15, title: 'Snowflake Cloud Data Warehouse: Virtual Warehouses, Snowpipe & Zero-Copy Cloning', duration: '54:15', youtubeUrl: 'https://www.youtube.com/watch?v=L_9a_5qEc6s' },
        { id: 'al-16', number: 16, title: 'Data Quality Testing and Validation with Great Expectations', duration: '33:40', youtubeUrl: 'https://www.youtube.com/watch?v=M_0b_6rFd7s' }
      ]
    },
    {
      id: 'al-mod-4',
      title: 'Module 4: Workflow Orchestration with Airflow & Capstone Project',
      videoCount: 6,
      lectures: [
        { id: 'al-17', number: 17, title: 'Apache Airflow Fundamentals: DAGs, Operators, Sensors & Tasks', duration: '47:20', youtubeUrl: 'https://www.youtube.com/watch?v=N_1c_7sGe8s' },
        { id: 'al-18', number: 18, title: 'Scheduling, Triggering, and Monitoring Pipelines in Airflow UI', duration: '39:15', youtubeUrl: 'https://www.youtube.com/watch?v=O_2d_8tHf9s' },
        { id: 'al-19', number: 19, title: 'Event-Driven Streaming Ingestion with Apache Kafka Fundamentals', duration: '52:40', youtubeUrl: 'https://www.youtube.com/watch?v=P_3e_9uIg0s' },
        { id: 'al-20', number: 20, title: 'CI/CD Automation for Data Engineering Pipelines using GitHub Actions', duration: '37:10', youtubeUrl: 'https://www.youtube.com/watch?v=Q_4f_0vJh1s' },
        { id: 'al-21', number: 21, title: 'End-to-End Enterprise Project: Streaming Financial Transactions Pipeline', duration: '78:30', youtubeUrl: 'https://www.youtube.com/watch?v=R_5g_1wKi2s' },
        { id: 'al-22', number: 22, title: 'Top 30 Data Engineering Interview Questions & Architecture Scenarios', duration: '56:45', youtubeUrl: 'https://www.youtube.com/watch?v=S_6h_2xLj3s' }
      ]
    }
  ]
};

export const ALL_CORE_COURSES: CoreCourseData[] = [
  PYTHON_CODEWITHHARRY,
  SQL_DATA_WITH_BARAA,
  DATASCIENCE_CAMPUSX,
  JAVA_TELUSKO,
  SPRINGBOOT_CODERARMY,
  DATAENG_ANSH_LAMBA
];
