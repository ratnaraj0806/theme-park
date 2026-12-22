/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/admin_page.js"
/*!******************************!*\
  !*** ./src/js/admin_page.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _auth_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.js */ \"./src/js/auth.js\");\n\n\ndocument.addEventListener('DOMContentLoaded', () => {\n    const logoutBtn = document.getElementById('logoutBtn');\n    if (logoutBtn) {\n        logoutBtn.addEventListener('click', async () => {\n            await (0,_auth_js__WEBPACK_IMPORTED_MODULE_0__.logout)();\n            window.location.href = 'admin_login.html';\n        });\n    }\n\n    (0,_auth_js__WEBPACK_IMPORTED_MODULE_0__.initAuthStateObserver)((user) => {\n        if (user) {\n            if (user.role !== 'admin' && user.email !== 'admin@themepark.com') {\n                alert(\"Access Denied: You are not authorized to view this page.\");\n                window.location.href = 'profile.html';\n                return;\n            }\n            fetchDashboardData();\n        } else {\n            window.location.href = 'admin_login.html';\n        }\n    });\n});\n\nasync function fetchDashboardData() {\n    const tableBody = document.getElementById('bookingsTableBody');\n    const totalBookingsEl = document.getElementById('totalBookings');\n    const cancelledBookingsEl = document.getElementById('cancelledBookings');\n    const totalRevenueEl = document.getElementById('totalRevenue');\n\n    try {\n        const token = localStorage.getItem('token');\n        const res = await fetch('http://localhost:5000/api/bookings', {\n            headers: { 'Authorization': `Bearer ${token}` }\n        });\n        if (!res.ok) throw new Error(\"Failed to fetch bookings\");\n        const bookings = await res.json();\n\n        // Calculate Stats\n        const totalCount = bookings.length;\n        const cancelledCount = bookings.filter(b => b.status === 'cancelled').length;\n        const revenue = bookings\n            .filter(b => b.status !== 'cancelled')\n            .reduce((sum, b) => sum + (Number(b.totalCost) || 0), 0);\n\n        // Update UI Stats\n        if(totalBookingsEl) totalBookingsEl.textContent = totalCount;\n        if(cancelledBookingsEl) cancelledBookingsEl.textContent = cancelledCount;\n        if(totalRevenueEl) totalRevenueEl.textContent = `₹${revenue.toLocaleString()}`;\n\n        // Update Table\n        if (bookings.length === 0) {\n            if(tableBody) tableBody.innerHTML = '<tr><td colspan=\"6\" class=\"text-center py-4\">No bookings found.</td></tr>';\n            return;\n        }\n\n        if(tableBody) tableBody.innerHTML = '';\n        bookings.forEach(booking => {\n            const date = new Date(booking.timestamp).toLocaleString();\n            const visitDate = new Date(booking.date).toLocaleDateString();\n            const isCancelled = booking.status === 'cancelled';\n            const statusBadge = isCancelled\n                ? '<span class=\"badge bg-danger\">Cancelled</span>'\n                : '<span class=\"badge bg-success\">Confirmed</span>';\n\n            const row = `\n                <tr class=\"${isCancelled ? 'table-secondary opacity-75' : ''}\">\n                    <td><small>${date}</small></td>\n                    <td>\n                        <div class=\"fw-bold\">${booking.name || 'N/A'}</div>\n                        <small class=\"text-muted\">${booking.email || 'N/A'}</small>\n                    </td>\n                    <td>${visitDate}</td>\n                    <td>${booking.adults} Ad, ${booking.children} Ch</td>\n                    <td class=\"fw-bold\">₹${booking.totalCost}</td>\n                    <td>${statusBadge}</td>\n                    <td>\n                        ${!isCancelled ? `<button class=\"btn btn-sm btn-danger cancel-btn\" data-id=\"${booking._id}\">Cancel</button>` : '-'}\n                    </td>\n                </tr>\n            `;\n            if(tableBody) tableBody.insertAdjacentHTML('beforeend', row);\n        });\n\n        document.querySelectorAll('.cancel-btn').forEach(btn => {\n            btn.addEventListener('click', async (e) => {\n                const bookingId = e.target.getAttribute('data-id');\n                if (confirm('Are you sure you want to cancel this booking?')) {\n                    await cancelBooking(bookingId);\n                }\n            });\n        });\n\n    } catch (error) {\n        console.error(\"Error fetching dashboard data:\", error);\n        if(tableBody) tableBody.innerHTML = `<tr><td colspan=\"6\" class=\"text-center text-danger py-4\">Error loading data: ${error.message}</td></tr>`;\n    }\n}\n\nasync function cancelBooking(bookingId) {\n    try {\n        const token = localStorage.getItem('token');\n        const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {\n            method: 'PUT',\n            headers: { 'Authorization': `Bearer ${token}` }\n        });\n        if (!res.ok) throw new Error(\"Failed to cancel booking\");\n        \n        alert(\"Booking Cancelled Successfully\");\n        fetchDashboardData();\n    } catch (error) {\n        console.error(\"Error cancelling booking:\", error);\n        alert(\"Failed to cancel booking: \" + error.message);\n    }\n}\n\n\n//# sourceURL=webpack://themepark/./src/js/admin_page.js?\n}");

/***/ },

/***/ "./src/js/auth.js"
/*!************************!*\
  !*** ./src/js/auth.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   initAuthStateObserver: () => (/* binding */ initAuthStateObserver),\n/* harmony export */   loginWithEmail: () => (/* binding */ loginWithEmail),\n/* harmony export */   logout: () => (/* binding */ logout),\n/* harmony export */   signInWithGoogle: () => (/* binding */ signInWithGoogle),\n/* harmony export */   signUpWithEmail: () => (/* binding */ signUpWithEmail)\n/* harmony export */ });\nconst API_URL = 'http://localhost:5000/api/auth';\n\nasync function signUpWithEmail(email, password, name) {\n    try {\n        const res = await fetch(`${API_URL}/register`, {\n            method: 'POST',\n            headers: { 'Content-Type': 'application/json' },\n            body: JSON.stringify({ email, password, name })\n        });\n        const data = await res.json();\n        if (!res.ok) throw new Error(data.error || 'Failed to sign up');\n        localStorage.setItem('token', data.token);\n        alert('Account created successfully!');\n        window.location.href = 'profile.html';\n        return data.user;\n    } catch (error) {\n        console.error(\"Error signing up:\", error);\n        alert(error.message);\n        throw error;\n    }\n}\n\nasync function loginWithEmail(email, password) {\n    try {\n        const res = await fetch(`${API_URL}/login`, {\n            method: 'POST',\n            headers: { 'Content-Type': 'application/json' },\n            body: JSON.stringify({ email, password })\n        });\n        const data = await res.json();\n        if (!res.ok) throw new Error(data.error || 'Failed to login');\n        localStorage.setItem('token', data.token);\n        alert('Logged in successfully!');\n        window.location.href = 'profile.html';\n        return data.user;\n    } catch (error) {\n        console.error(\"Error logging in:\", error);\n        alert(error.message);\n        throw error;\n    }\n}\n\nasync function signInWithGoogle() {\n    alert('Google Sign-In is not currently supported with the custom MongoDB backend. Please use email/password.');\n}\n\nasync function logout() {\n    localStorage.removeItem('token');\n    window.location.href = 'login.html';\n}\n\nfunction initAuthStateObserver(updateUI) {\n    const token = localStorage.getItem('token');\n    if (!token) {\n        console.log(\"User is signed out\");\n        if (updateUI) updateUI(null);\n        return;\n    }\n\n    fetch(`${API_URL}/me`, {\n        headers: { 'Authorization': `Bearer ${token}` }\n    })\n    .then(res => res.json())\n    .then(data => {\n        if (data.user) {\n            console.log(\"User is signed in:\", data.user.email);\n            if (updateUI) updateUI(data.user);\n        } else {\n            localStorage.removeItem('token');\n            if (updateUI) updateUI(null);\n        }\n    })\n    .catch(err => {\n        console.error(\"Auth state error:\", err);\n        if (updateUI) updateUI(null);\n    });\n}\n\n\n//# sourceURL=webpack://themepark/./src/js/auth.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/js/admin_page.js");
/******/ 	
/******/ })()
;