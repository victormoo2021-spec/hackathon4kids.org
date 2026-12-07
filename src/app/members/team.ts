/*
  Roster for /members: "Current team" then "Past team", in this order.

  To update: edit the entries below. Move someone to the past team with `current: false`.
  Photos and bios: easiest is to drop files in public/team/ named by first name, lowercase:
    public/team/oliver.jpg (or .png/.webp, square, 400x400 is plenty) and public/team/oliver.txt (bio, plain text).
  Those files win over the photo/bio fields below. Owner approved photos (2026-12).
  No school names in bios. A person with no bio or photo shows name + monogram only.
*/

export type Person = {
  name: string
  role?: string
  current: boolean // current team vs. past team
  photo?: string
  bio?: string
  tags?: string[] // courses they taught (free text; older courses are fine here)
}

export const team: Person[] = [
  { name: 'Aydin', current: true }, // bio + photo: public/team/<name>.txt + .jpg
  {
    name: 'Victor',
    role: 'Vice President, Instructor',
    current: true,
    photo: '/victor_jiang.jpg',
    tags: ['Intro to Algebra'],
    bio: 'Victor is a high school junior. He enjoys taekwondo and robotics, and has been coding since 6th grade. He has worked with Java, JavaScript, Python and C++.',
  },
  { name: 'Ryan', current: true }, // bio + photo: public/team/<name>.txt + .jpg
  { name: 'Aarav', current: true }, // bio + photo: public/team/<name>.txt + .jpg
  { name: 'Oliver', current: true }, // bio + photo: public/team/<name>.txt + .jpg
  { name: 'Minkyul', current: true }, // bio + photo: public/team/<name>.txt + .jpg
  {
    name: 'Johnny',
    role: 'Co-President, Instructor',
    current: false,
    photo: '/johnny_wang.jpg',
    tags: ['Robotics'],
    bio: 'Johnny is a high school senior who likes programming, robotics, and football. He has 2 years of programming experience and 3 years of robotics experience. Johnny is currently the programming mentor for 2 middle school robotics teams and seeks to pass on his programming knowledge.',
  },
  {
    name: 'Kartik',
    role: 'Co-President, Instructor',
    current: false,
    photo: '/kartik_balu.jpg',
    tags: ['AP CSA'],
    bio: 'Kartik is a high school senior. He is interested in Coding, Math and Soccer. In his free time, he enjoys hiking and spending time with his family. He also enjoys playing soccer with his friends. Being with friends is something he always prefers which helps balance his high school academic life.',
  },
  {
    name: 'Michael',
    role: 'Advisor',
    current: false,
    photo: '/michael_lan.jpg',
    tags: ['Git + GitHub', 'AP CSA'],
    bio: 'Michael is a second-year at UCLA majoring in computer science and minoring in philosophy. His research interests include functional programming, programming language design, and compilers. He also love software engineering and has 2+ years of experience in full-stack software development and DevOps.',
  },
  {
    name: 'Chris',
    role: 'Former Leadership',
    current: false,
    photo: '/chris_wang.jpg',
    tags: ['AMC 10', 'AP Physics 1'],
    bio: 'Chris is a high school graduate. He is interested in a variety of STEM related topics such as mathematics, reading, science, and especially astronomy. He enjoys witnessing the wonders of the natural world and outer space. Chris is also one who is always willing to help out others or the community. During his free time, he likes to hang out with his friends or exercise.',
  },
  {
    name: 'Eric',
    role: 'Former Leadership',
    current: false,
    photo: '/eric_lan.jpg',
    tags: ['AP CSA'],
    bio: "Eric is a high school graduate. He is interested in scripting, modeling, and graphic design. In his free time, Eric enjoys hiking, gaming, photography, and pondering life's big questions. Eric finds solace and inspiration in the great outdoors. Hiking through nature's scenic trails allows him to escape the hustle and bustle of everyday life, connecting him with the serenity and beauty of the natural world.",
  },
  {
    name: 'Ben',
    role: 'Former Leadership',
    current: false,
    photo: '/benjamin_man.jpg',
    tags: ['Game Development'],
    bio: "Ben is a first-year at UCLA studying computer science and linguistics. He enjoys developing web apps and games, and has been learning programming for 4+ years. He's experienced in Javascript, Python, C#, and Java. In his free time he like playing badminton and experimenting with things on his computer like digital art, music production, photo manipulation, Android development, along with many other things.",
  },
  {
    name: 'Rohan',
    role: 'Advisor',
    current: false,
    photo: '/rohan_gulati.jpg',
    tags: ['AP CSA'],
    bio: 'Rohan is a second-year at UC Berkeley. His passions include computer science, physics, machine learning, and sustainability. He enjoys engaging in research and staying involved in his community either through service or education. He has taught a variety of topics from pure math to robot automation. As a teacher, his primary goal is to play a role in helping someone discover their own spark or passion.',
  },
  {
    name: 'Sri',
    role: 'Co-Founder',
    current: false,
    photo: '/srinidhi_raghavendran.jpg',
    tags: ['AP CSA', 'Python'],
    bio: 'Sri is a third-year at UC Berkeley studying computer science. He enjoys math, computer science, cricket and basketball. He has taken multiple computer science courses at local community colleges and is highly proficient in Java, HTML, CSS and Python. Sri takes pleasure in giving back to his community and his parent’s home country.',
  },
  {
    name: 'Ojus',
    role: 'Co-Founder',
    current: false,
    photo: '/ojus_garg.jpg',
    tags: ['AP CSA'],
    bio: 'Ojus is a third-year at UC Berkeley studying computer science. He is a STEM-oriented student who has passions in computer science, math, and finance. Ojus loves to give back to his community and help underprivileged kids around the world.',
  },
  {
    name: 'Egan',
    role: 'Advisor',
    current: false,
    photo: '/egan_wang.jpg',
    tags: ['AMC 8'],
    bio: "Egan is a first-year in UT Austin's honors engineering program. He enjoys writing in his spare time, but also takes pleasure in debate. Egan teaches AMC math but has extensive background in other subjects as well such as Java and science.",
  },
]
