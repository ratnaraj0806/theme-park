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

/***/ "./src/js/signup_page.js"
/*!*******************************!*\
  !*** ./src/js/signup_page.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _auth_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.js */ \"./src/js/auth.js\");\n\r\n\r\ndocument.addEventListener('DOMContentLoaded', () => {\r\n    const form = document.querySelector('form');\r\n    if (form) {\r\n        form.addEventListener('submit', async (e) => {\r\n            e.preventDefault();\r\n            const name = document.getElementById('signupName').value;\r\n            const email = document.getElementById('signupEmail').value;\r\n            const phone = document.getElementById('signupPhone').value;\r\n            const password = document.getElementById('signupPassword').value;\r\n\r\n            await (0,_auth_js__WEBPACK_IMPORTED_MODULE_0__.signUpWithEmail)(email, password, name);\r\n        });\r\n    }\r\n\r\n    const googleBtn = document.getElementById('googleSignUpBtn');\r\n    if (googleBtn) {\r\n        googleBtn.addEventListener('click', async () => {\r\n            await (0,_auth_js__WEBPACK_IMPORTED_MODULE_0__.signInWithGoogle)();\r\n        });\r\n    }\r\n});\r\n\n\n//# sourceURL=webpack://themepark/./src/js/signup_page.js?\n}");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/js/signup_page.js");
/******/ 	
/******/ })()
;