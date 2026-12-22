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

/***/ "./src/js/auth.js"
/*!************************!*\
  !*** ./src/js/auth.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   initAuthStateObserver: () => (/* binding */ initAuthStateObserver),\n/* harmony export */   loginWithEmail: () => (/* binding */ loginWithEmail),\n/* harmony export */   logout: () => (/* binding */ logout),\n/* harmony export */   signInWithGoogle: () => (/* binding */ signInWithGoogle),\n/* harmony export */   signUpWithEmail: () => (/* binding */ signUpWithEmail)\n/* harmony export */ });\nconst API_URL = 'http://localhost:5000/api/auth';\n\nasync function signUpWithEmail(email, password, name) {\n    try {\n        const res = await fetch(`${API_URL}/register`, {\n            method: 'POST',\n            headers: { 'Content-Type': 'application/json' },\n            body: JSON.stringify({ email, password, name })\n        });\n        const data = await res.json();\n        if (!res.ok) throw new Error(data.error || 'Failed to sign up');\n        localStorage.setItem('token', data.token);\n        alert('Account created successfully!');\n        window.location.href = 'profile.html';\n        return data.user;\n    } catch (error) {\n        console.error(\"Error signing up:\", error);\n        alert(error.message);\n        throw error;\n    }\n}\n\nasync function loginWithEmail(email, password) {\n    try {\n        const res = await fetch(`${API_URL}/login`, {\n            method: 'POST',\n            headers: { 'Content-Type': 'application/json' },\n            body: JSON.stringify({ email, password })\n        });\n        const data = await res.json();\n        if (!res.ok) throw new Error(data.error || 'Failed to login');\n        localStorage.setItem('token', data.token);\n        alert('Logged in successfully!');\n        window.location.href = 'profile.html';\n        return data.user;\n    } catch (error) {\n        console.error(\"Error logging in:\", error);\n        alert(error.message);\n        throw error;\n    }\n}\n\nasync function signInWithGoogle() {\n    alert('Google Sign-In is not currently supported with the custom MongoDB backend. Please use email/password.');\n}\n\nasync function logout() {\n    localStorage.removeItem('token');\n    window.location.href = 'login.html';\n}\n\nfunction initAuthStateObserver(updateUI) {\n    const token = localStorage.getItem('token');\n    if (!token) {\n        console.log(\"User is signed out\");\n        if (updateUI) updateUI(null);\n        return;\n    }\n\n    fetch(`${API_URL}/me`, {\n        headers: { 'Authorization': `Bearer ${token}` }\n    })\n    .then(res => res.json())\n    .then(data => {\n        if (data.user) {\n            console.log(\"User is signed in:\", data.user.email);\n            if (updateUI) updateUI(data.user);\n        } else {\n            localStorage.removeItem('token');\n            if (updateUI) updateUI(null);\n        }\n    })\n    .catch(err => {\n        console.error(\"Auth state error:\", err);\n        if (updateUI) updateUI(null);\n    });\n}\n\n\n//# sourceURL=webpack://themepark/./src/js/auth.js?\n}");

/***/ },

/***/ "./src/js/booking_page.js"
/*!********************************!*\
  !*** ./src/js/booking_page.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _auth_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.js */ \"./src/js/auth.js\");\n\n\nlet currentUser = null;\n\n(0,_auth_js__WEBPACK_IMPORTED_MODULE_0__.initAuthStateObserver)((user) => {\n    if (user) {\n        currentUser = user;\n        const inputs = document.querySelectorAll('input');\n        if (inputs.length > 0) {\n            if (!inputs[0].value) inputs[0].value = user.displayName || '';\n            if (!inputs[1].value) inputs[1].value = user.email || '';\n        }\n    }\n});\n\ndocument.addEventListener('DOMContentLoaded', () => {\n    const form = document.querySelector('form');\n    if (form) {\n        form.addEventListener('submit', async (e) => {\n            e.preventDefault();\n\n            if (!currentUser) {\n                alert(\"Please login to book tickets!\");\n                window.location.href = \"login.html\";\n                return;\n            }\n\n            const name = document.getElementById('name').value;\n            const email = document.getElementById('email').value;\n            const date = document.getElementById('date').value;\n            const phone = document.getElementById('phone').value;\n\n            const adults = parseInt(document.getElementById('adults').value) || 0;\n            const children = parseInt(document.getElementById('children').value) || 0;\n            const expressPass = document.getElementById('expressPass').checked;\n            const food = document.getElementById('preBookFood').checked;\n\n            if (!date) {\n                alert(\"Please select a date.\");\n                return;\n            }\n\n            let total = (adults * 800) + (children * 500);\n            const peopleCount = adults + children;\n            if (expressPass) total += (peopleCount * 400);\n            if (food) total += (peopleCount * 250);\n\n            const booking = {\n                name,\n                email,\n                date,\n                phone,\n                adults,\n                children,\n                expressPass,\n                food,\n                totalCost: total\n            };\n\n            try {\n                alert(`Processing Booking...\\nSeding confirmation email to ${currentUser.email}...`);\n                const token = localStorage.getItem('token');\n                if (!token) throw new Error(\"Not authenticated\");\n\n                const res = await fetch('http://localhost:5000/api/bookings', {\n                    method: 'POST',\n                    headers: {\n                        'Content-Type': 'application/json',\n                        'Authorization': `Bearer ${token}`\n                    },\n                    body: JSON.stringify(booking)\n                });\n                \n                if (!res.ok) {\n                    const data = await res.json();\n                    throw new Error(data.error || \"Failed to create booking\");\n                }\n\n                alert(`Booking Confirmed! Total: ₹${total}\\n\\nE-Ticket with QR Code has been sent to your email.`);\n                window.location.href = \"profile.html\";\n            } catch (e) {\n                console.error(\"Error adding document: \", e);\n                alert(\"Error processing booking: \" + e.message);\n            }\n        });\n    }\n});\n\n\n//# sourceURL=webpack://themepark/./src/js/booking_page.js?\n}");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/js/booking_page.js");
/******/ 	
/******/ })()
;