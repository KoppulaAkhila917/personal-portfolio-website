# Akhila Koppula Portfolio

A responsive portfolio website built using React.js, JavaScript, HTML5, and CSS3 to present my education, skills, projects, GitHub activity, and contact details in a simple, user-friendly interface.

## ✨ Features

- **Home:** Introduction with an avatar and View Resume and Download Resume buttons.
- **About Me:** Short summary, highlights, and an education timeline.
- **Skills and Tools:** Technical skills and tools shown with their logos.
- **Projects:** Project cards with cover image, description, tech stack, and links. A View more button appears when there are more than three projects.
- **GitHub Activity:** Public profile statistics and contribution calendar.
- **Contact:** Contact cards and a message form.
- **Responsive UI:** Layouts for phone, tablet, and laptop screens, with a sticky navigation bar.
- **Animations:** Simple CSS fade, float, and hover effects.

## 🛠️ Technologies Used

- **Frontend:** React.js, JavaScript (ES6+), HTML5, CSS3
- **Icons:** React Icons
- **State Management:** React Hooks
- **Build Tool:** Vite
- **Development Tools:** Visual Studio Code, Git, GitHub

## 📁 Project Structure

```
akhila-koppula-portfolio/
│
├── public/
│   ├── covers/
│   ├── avatar.svg
│   └── Akhila_Koppula_Resume.pdf
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   └── Footer.jsx
│   │
│   ├── sections/
│   │   ├── Home/          (Home.jsx, Home.css)
│   │   ├── About/         (About.jsx, About.css)
│   │   ├── Skills/        (Skills.jsx, Skills.css)
│   │   ├── Projects/      (Projects.jsx, Projects.css)
│   │   ├── GitHubStats/   (GitHubStats.jsx, GitHubStats.css)
│   │   └── Contact/       (Contact.jsx, Contact.css)
│   │
│   ├── data/
│   │   ├── about.js
│   │   ├── education.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

- Node.js (18 or newer)
- npm
- Git

### 1. Clone the Repository

```
git clone https://github.com/KoppulaAkhila917/akhila-koppula-portfolio.git
```

### 2. Navigate to the Project Directory

```
cd akhila-koppula-portfolio
```

### 3. Install Dependencies

```
npm install
```

### 4. Start the Development Server

```
npm run dev
```

### 5. Open the Application

Open the local URL displayed in your terminal, usually:

```
http://localhost:5173
```

## 🔄 How It Works

1. **Home:** Read the introduction, then view or download the resume.
2. **About Me:** See the highlights and education history.
3. **Skills:** Browse technical skills and tools.
4. **Projects:** Open the GitHub or live demo link of a project.
5. **GitHub Activity:** Check repository statistics and contributions.
6. **Contact:** Use the contact cards or send a message through the form.

## 📄 Page Sections

| Link | Section |
| --- | --- |
| `#home` | Home |
| `#about` | About Me |
| `#skills` | Skills and Tools |
| `#projects` | Projects |
| `#github` | GitHub Activity |
| `#contact` | Contact |

⭐ This project was developed to practice React.js, component-based development, state management, and responsive web design.