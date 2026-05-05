# Employee Management Web Application

A complete Employee Management System built with Vue.js 3, Vite, Axios, and Bootstrap 5.

## Features

- **CRUD Operations**: Create, Read, Update, Delete employees
- **Responsive UI**: Modern, clean interface using Bootstrap 5
- **API Integration**: Uses Axios for HTTP requests to MockAPI
- **Loading Indicators**: Shows loading state during API calls
- **Alerts**: Success and error notifications
- **Confirmation Dialogs**: Confirm before deleting employees

## Project Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### API Configuration

The application uses MockAPI for data storage. The API endpoint is configured in `src/config.ts`:

```typescript
const API_BASE_URL = 'https://69f75341dd0c226688ed9f5a.mockapi.io/employee';
```

The API resource is `employee` with the following fields:
- `id` (auto-generated)
- `name` (string)
- `designation` (string)
- `department` (string)
- `salary` (number)

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the project:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Alert.vue          # Alert component for notifications
│   ├── ConfirmModal.vue   # Confirmation modal for delete
│   ├── EmployeeForm.vue   # Form modal for add/edit
│   └── EmployeeList.vue   # Table component for employees
├── services/
│   └── employeeService.ts # API service for employee operations
├── App.vue                # Main application component
├── config.ts              # API configuration
├── main.ts                # Application entry point
└── style.css              # Global styles
```

## Technologies Used

- **Vue 3**: Progressive JavaScript framework
- **Vite**: Fast build tool and development server
- **TypeScript**: Typed JavaScript
- **Axios**: HTTP client for API requests
- **Bootstrap 5**: CSS framework for responsive design

**##ScreenShot**

![image](https://github.com/manishreddy16/ElevateHR/blob/main/src/assets/image.png)
