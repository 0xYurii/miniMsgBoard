# Mini Message Board

A simple, lightweight message board application built with Express.js and EJS templating. Users can view messages and post new ones with their name and message text.

## 🚀 Features

- View all messages with author names and timestamps
- Add new messages through a simple form
- Clean and responsive interface
- In-memory message storage

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/0xYurii/miniMsgBoard.git
cd miniMsgBoard
```

2. Install dependencies:
```bash
npm install
```

##  Running the Application

### Production mode:
```bash
npm start
```

### Development mode (with auto-restart):
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
miniMsgBoard/
├── app.js                  # Main application file
├── controllers/            # Controller logic (future implementation)
├── routers/
│   ├── indexRouter.js     # Home page routes and messages data
│   └── newMessRouter.js   # New message routes
├── views/
│   ├── index.ejs          # Home page template
│   └── form.ejs           # New message form template
└── package.json
```

## 🎯 Usage

1. **View Messages**: Navigate to `http://localhost:3000` to see all messages
2. **Add Message**: Click "Add a new message" or go to `http://localhost:3000/new`
3. **Submit**: Fill in your name and message, then click Submit

## 🔧 Technologies Used

- **Express.js** - Web application framework
- **EJS** - Templating engine
- **Node.js** - Runtime environment


## 👤 Author

**Yurii Bee**

---

Made with ❤️ as part of The Odin Project
