# Employee Management Dashboard

A modern **Employee Management Dashboard** built using **React.js** with a clean dark UI, mock authentication, and full CRUD capabilities. This project demonstrates real-world React architecture, reusable components, and state management using localStorage.

---

## 🚀 Project Overview

This application allows users to:

* Log in using mock authentication
* View a dashboard summary of employees
* Add, edit, delete employees
* Upload and preview profile images
* Toggle active/inactive status
* Search and filter employees (combined filters)
* Print the employee list

The focus of this project is **code quality, UI/UX, and proper React structure**, not backend complexity.

---

## 🧰 Tech Stack

* **React.js** (Vite)
* **React Router DOM** – routing & protected routes
* **Tailwind CSS** – modern, responsive UI
* **UUID** – unique employee IDs
* **LocalStorage** – mock data persistence

---

## 🔐 Authentication

* Authentication is **mocked**
* Login state is stored in `localStorage`
* Dashboard routes are protected

**Demo Credentials**

```
Email: admin@example.com
Password: admin123
```

---

## 📊 Features

### Dashboard Summary

* Total Employees
* Active Employees
* Inactive Employees

### Employee Management

* Add Employee
* Edit Employee (same form reused)
* Delete Employee (confirmation modal)
* Upload Profile Image with preview
* Toggle Active / Inactive status

### Search & Filter

* Search by employee name
* Filter by gender
* Filter by active/inactive status
* Filters work **together**

### Other

* Print employee list
* Loading and empty states handled
* Responsive & accessible UI

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── auth/
│   ├── dashboard/
│   ├── employee/
│   └── common/
├── hooks/
├── utils/
├── App.jsx
├── main.jsx
```

---

## ▶️ How to Run Locally

1. **Clone the repository**

```bash
git clone https://github.com/SubhamSaha0/employee-dashboard
cd employee-dashboard
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

4. Open your browser and visit:

```
http://localhost:5173
```

---

## 🧠 Design Decisions & Assumptions

* **LocalStorage** used instead of backend to keep focus on frontend logic
* **UUIDs** used for stable and unique employee identification
* Single reusable form for Add & Edit to reduce duplication
* Confirmation modal implemented instead of `window.confirm` for better UX
* Dark theme chosen for modern UI consistency


---

## ✅ Conclusion

This project reflects **production-ready React practices**, clean component architecture, and strong UI/UX fundamentals. It is intentionally scoped to highlight frontend engineering quality rather than backend complexity.

---

**Author:** Subham
