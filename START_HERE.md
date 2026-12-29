DAY 2 | CLASS MESSAGE BOARD
This ZIP stands on its own. You only need this folder. Use pretend messages.
You do not need to write any code or create a database by hand.

ONCE: Extract All. In VS Code choose File > Open Folder. Select the folder that
contains backend, frontend, postman and this file. Open Terminal > New Terminal.
Choose Command Prompt in the dropdown beside +. Run one line at a time.
Use Node.js 24.x with npm, MongoDB Community Server as a Windows service and
Postman Desktop for the tests. The first installation needs internet access.

CHECK in Terminal 1, from Day2_Message_Board:
  node -v
  npm -v
  sc query MongoDB
  dir
Look for RUNNING. If STOPPED, use net start MongoDB from an administrator
Command Prompt. If there is no such service, ask your lab instructor.

FIRST RUN | Terminal 1, from Day2_Message_Board:
  cd backend
  npm ci
  copy .env.example .env
  npm start
Skip the copy if .env already exists. Leave this terminal open.
Wait for MongoDB connected and API ready on port 5050.
Open http://127.0.0.1:5050/api/health in your browser.
Expected: {"database":"connected"}

FIRST RUN | Terminal 2, NEW Command Prompt from Day2_Message_Board:
  cd frontend
  npm ci
  npm run dev
Open http://localhost:5173/ exactly. Type Hello class. Click Post.
Refresh the page. Hello class should still be there. Try just spaces.
Do not close the two terminals while you use the board.

AFTER A SHUTDOWN | Check MongoDB and open two NEW terminals from the project folder.
  Terminal 1: cd backend
              npm start
  Terminal 2: cd frontend
              npm run dev
Use Ctrl+C in each terminal to stop it. Confirm with Y if asked. Skip npm ci
unless reinstalling packages. You do not need to copy .env again.

OPEN README.md for Postman, troubleshooting, the CORS exercise and hosting.
