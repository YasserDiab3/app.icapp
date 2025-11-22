// ===== Helper Functions (Fallback) =====
const safeLog = function(...args) {
    if (typeof console !== 'undefined' && console.log) {
        console.log(...args);
    }
};

const safeError = function(...args) {
    if (typeof console !== 'undefined' && console.error) {
        console.error(...args);
    }
};

const safeWarn = function(...args) {
    if (typeof console !== 'undefined' && console.warn) {
        console.warn(...args);
    }
};

const showNotification = function(message, type) {
    // Fallback notification
    if (typeof Notification !== 'undefined' && Notification[type]) {
        Notification[type](message);
    } else {
        alert(message);
    }
};

// ===== تهيئة الأحداث عند تحميل الصفحة =====
function initLoginEvents() {
    // تهيئة أحداث تسجيل الدخول
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        // إزالة المعالجات القديمة إن وجدت
        const newForm = loginForm.cloneNode(true);
        loginForm.parentNode.replaceChild(newForm, loginForm);
        
        // ربط حدث submit
        newForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const rememberCheckbox = document.getElementById('remember-me');
            
            if (!usernameInput || !passwordInput) {
                showNotification('حدث خطأ في تحميل نموذج تسجيل الدخول', 'error');
                return;
            }
            
            const email = usernameInput.value.trim();
            const password = passwordInput.value;
            const remember = rememberCheckbox ? rememberCheckbox.checked : false;
            
            if (!email || !password) {
                showNotification('يرجى إدخال البريد الإلكتروني وكلمة المرور', 'error');
                return;
            }
            
            // تعطيل النموذج أثناء المعالجة
            const submitBtn = newForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin ml-2"></i> جاري تسجيل الدخول...';
            }
            
            try {
                // التحقق من وجود Auth قبل الاستخدام
                if (typeof Auth === 'undefined' || !Auth.login) {
                    safeError('❌ Auth غير معرفة:', { 
                        AuthDefined: typeof Auth !== 'undefined',
                        hasLogin: typeof Auth !== 'undefined' && typeof Auth.login === 'function'
                    });
                    throw new Error('نظام المصادقة غير جاهز بعد. يرجى تحديث الصفحة والمحاولة مرة أخرى.');
                }
                
                safeLog('🔄 بدء عملية تسجيل الدخول...', { email: email.substring(0, 3) + '***' });
                
                // استدعاء دالة تسجيل الدخول
                let result;
                try {
                    result = await Auth.login(email, password, remember);
                    
                    // سجلات تفصيلية مباشرة
                    console.log('📥 ===== نتيجة تسجيل الدخول =====');
                    console.log('نوع النتيجة:', typeof result);
                    console.log('النتيجة الكاملة:', result);
                    console.log('result === true:', result === true);
                    console.log('result === false:', result === false);
                    console.log('result === null:', result === null);
                    console.log('result === undefined:', result === undefined);
                    
                    if (result && typeof result === 'object') {
                        console.log('result.success:', result.success);
                        console.log('result.success === true:', result.success === true);
                        console.log('result.requiresPasswordChange:', result.requiresPasswordChange);
                        console.log('result.isFirstLogin:', result.isFirstLogin);
                        console.log('مفاتيح الكائن:', Object.keys(result));
                    }
                    console.log('=====================================');
                    
                    safeLog('📥 نتيجة تسجيل الدخول:', { 
                        resultType: typeof result,
                        isObject: typeof result === 'object',
                        isNull: result === null,
                        isUndefined: result === undefined,
                        isFalse: result === false,
                        isTrue: result === true,
                        hasSuccess: result && typeof result === 'object' && result.success,
                        successValue: result && typeof result === 'object' ? result.success : 'N/A',
                        fullResult: result
                    });
                } catch (loginError) {
                    console.error('❌ ===== خطأ في Auth.login =====');
                    console.error('الخطأ:', loginError);
                    console.error('رسالة الخطأ:', loginError?.message);
                    console.error('Stack:', loginError?.stack);
                    console.error('=====================================');
                    
                    safeError('❌ خطأ في Auth.login:', loginError);
                    safeError('❌ تفاصيل الخطأ:', {
                        message: loginError?.message,
                        stack: loginError?.stack,
                        name: loginError?.name
                    });
                    throw loginError;
                }
                
                // Auth.login ترجع object مع success: true عند النجاح، أو false عند الفشل
                // فحص شامل للنتيجة
                let loginSuccess = false;
                
                console.log('🔍 ===== فحص حالة تسجيل الدخول =====');
                
                if (result === true) {
                    loginSuccess = true;
                    console.log('✅ النتيجة هي true مباشرة');
                    safeLog('✅ النتيجة هي true مباشرة');
                } else if (result === false || result === null || result === undefined) {
                    loginSuccess = false;
                    console.log('❌ النتيجة هي false/null/undefined:', result);
                    safeLog('❌ النتيجة هي false/null/undefined');
                } else if (result && typeof result === 'object') {
                    console.log('🔍 فحص الكائن...');
                    console.log('result.success:', result.success);
                    console.log('result.success === true:', result.success === true);
                    console.log('result.success === false:', result.success === false);
                    console.log('result.success === undefined:', result.success === undefined);
                    
                    // فحص success property بشكل دقيق
                    if (result.success === true) {
                        loginSuccess = true;
                        console.log('✅ result.success === true - نجاح');
                        safeLog('✅ result.success === true');
                    } else if (result.success === false) {
                        loginSuccess = false;
                        console.log('❌ result.success === false - فشل');
                        safeLog('❌ result.success === false');
                    } else if (result.success === undefined) {
                        console.log('⚠️ result.success غير محدد، فحص خصائص أخرى...');
                        console.log('result.requiresPasswordChange:', result.requiresPasswordChange);
                        console.log('result.isFirstLogin:', result.isFirstLogin);
                        
                        // إذا كان success غير محدد، نفحص إذا كان الكائن يحتوي على خصائص النجاح
                        if (result.requiresPasswordChange !== undefined || result.isFirstLogin !== undefined) {
                            // إذا كان الكائن يحتوي على requiresPasswordChange أو isFirstLogin، فهذا يعني نجاح تسجيل الدخول
                            loginSuccess = true;
                            console.log('✅ النتيجة تحتوي على requiresPasswordChange أو isFirstLogin - نجاح');
                            safeLog('✅ النتيجة تحتوي على requiresPasswordChange أو isFirstLogin - نجاح');
                        } else {
                            loginSuccess = false;
                            console.log('❌ النتيجة لا تحتوي على success ولا على requiresPasswordChange/isFirstLogin');
                            safeLog('❌ النتيجة لا تحتوي على success ولا على requiresPasswordChange/isFirstLogin');
                        }
                    } else {
                        // أي قيمة أخرى لـ success
                        loginSuccess = Boolean(result.success);
                        console.log(`⚠️ result.success = ${result.success}, loginSuccess = ${loginSuccess}`);
                        safeLog(`⚠️ result.success = ${result.success}, loginSuccess = ${loginSuccess}`);
                    }
                } else {
                    // أي نوع آخر
                    loginSuccess = Boolean(result);
                    console.log(`⚠️ نوع غير متوقع: ${typeof result}, loginSuccess = ${loginSuccess}`);
                    safeLog(`⚠️ نوع غير متوقع: ${typeof result}, loginSuccess = ${loginSuccess}`);
                }
                
                console.log('✅ loginSuccess النهائي:', loginSuccess);
                console.log('=====================================');
                
                safeLog('✅ حالة تسجيل الدخول النهائية:', { 
                    loginSuccess, 
                    resultType: typeof result,
                    isObject: typeof result === 'object',
                    isNull: result === null,
                    isUndefined: result === undefined,
                    isFalse: result === false,
                    isTrue: result === true,
                    hasSuccessProp: result && typeof result === 'object' && 'success' in result,
                    successValue: result && typeof result === 'object' ? result.success : 'N/A',
                    hasRequiresPasswordChange: result && typeof result === 'object' ? 'requiresPasswordChange' in result : false,
                    hasIsFirstLogin: result && typeof result === 'object' ? 'isFirstLogin' in result : false,
                    fullResult: result
                });
                
                if (loginSuccess) {
                    // نجح تسجيل الدخول
                    safeLog('✅ تسجيل الدخول ناجح - إخفاء شاشة تسجيل الدخول...');
                    
                    // استخدام UI.showMainApp إذا كان متوفراً (الأفضل)
                    if (typeof UI !== 'undefined' && typeof UI.showMainApp === 'function') {
                        try {
                            await UI.showMainApp();
                            safeLog('✅ تم استدعاء UI.showMainApp()');
                        } catch (uiError) {
                            safeWarn('⚠️ خطأ في UI.showMainApp():', uiError);
                            // Fallback: استخدام UI.hideLoginScreen
                            if (typeof UI.hideLoginScreen === 'function') {
                                try {
                                    UI.hideLoginScreen();
                                    safeLog('✅ تم استدعاء UI.hideLoginScreen() كبديل');
                                } catch (hideError) {
                                    safeWarn('⚠️ خطأ في UI.hideLoginScreen():', hideError);
                                }
                            }
                        }
                    } else if (typeof UI !== 'undefined' && typeof UI.hideLoginScreen === 'function') {
                        // استخدام UI.hideLoginScreen إذا كان متوفراً
                        try {
                            UI.hideLoginScreen();
                            safeLog('✅ تم استدعاء UI.hideLoginScreen()');
                        } catch (uiError) {
                            safeWarn('⚠️ خطأ في UI.hideLoginScreen():', uiError);
                        }
                    } else {
                        // Fallback: إخفاء يدوي
                        const loginScreen = document.getElementById('login-screen');
                        const mainApp = document.getElementById('main-app');
                        
                        if (loginScreen) {
                            loginScreen.style.display = 'none';
                            safeLog('✅ تم إخفاء login-screen يدوياً');
                        }
                        
                        if (mainApp) {
                            mainApp.style.display = 'flex';
                            safeLog('✅ تم إظهار main-app يدوياً');
                        }
                        
                        document.body.classList.add('app-active');
                    }
                    
                    // تحميل التطبيق (إذا لم يتم تحميله بالفعل من showMainApp)
                    if (typeof App !== 'undefined' && typeof App.load === 'function') {
                        try {
                            App.load();
                            safeLog('✅ تم استدعاء App.load()');
                        } catch (appError) {
                            safeWarn('⚠️ خطأ في App.load():', appError);
                        }
                    }
                    
                    // التحقق من الحاجة لتغيير كلمة المرور
                    if (result && typeof result === 'object' && (result.requiresPasswordChange || result.isFirstLogin)) {
                        setTimeout(() => {
                            showNotification('يرجى تغيير كلمة المرور من الإعدادات', 'info');
                        }, 500);
                    }
                } else {
                    // فشل تسجيل الدخول
                    console.log('❌ ===== فشل تسجيل الدخول =====');
                    console.log('النتيجة:', result);
                    console.log('نوع النتيجة:', typeof result);
                    safeLog('❌ فشل تسجيل الدخول');
                    
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                    }
                    
                    // Auth.login ترجع false عند الفشل، والرسالة تظهر من داخل Auth.login
                    // لا حاجة لإظهار رسالة إضافية هنا إلا إذا كانت هناك رسالة مخصصة
                    if (result && typeof result === 'object' && result.message) {
                        showNotification(result.message, 'error');
                    } else if (!result || result === false) {
                        // إذا لم تكن هناك رسالة محددة، نعرض رسالة عامة
                        console.warn('⚠️ فشل تسجيل الدخول بدون رسالة خطأ محددة');
                        safeWarn('⚠️ فشل تسجيل الدخول بدون رسالة خطأ محددة');
                        
                        // فحص إذا كانت قاعدة البيانات فارغة
                        const usersCount = (typeof AppState !== 'undefined' && AppState.appData && AppState.appData.users) 
                            ? AppState.appData.users.length 
                            : 0;
                        
                        console.log('📊 عدد المستخدمين في قاعدة البيانات:', usersCount);
                        
                        // محاولة عرض رسالة مفيدة
                        if (typeof Notification !== 'undefined' && typeof Notification.error === 'function') {
                            // إذا كانت قاعدة البيانات فارغة، نعرض رسالة واضحة
                            if (usersCount === 0) {
                                const hasGoogleConfig = typeof AppState !== 'undefined' 
                                    && AppState.googleConfig 
                                    && AppState.googleConfig.appsScript.enabled 
                                    && AppState.googleConfig.sheets.spreadsheetId;
                                
                                if (hasGoogleConfig) {
                                    Notification.error('قاعدة البيانات فارغة. يرجى التحقق من إعدادات Google Sheets أو الاتصال بالمدير.');
                                } else {
                                    Notification.error('قاعدة البيانات فارغة. يرجى تفعيل Google Sheets في الإعدادات أو الاتصال بالمدير.');
                                }
                            } else {
                                // رسالة عامة
                                setTimeout(() => {
                                    console.log('💡 نصيحة: تحقق من رسائل الخطأ أعلاه في Console');
                                }, 100);
                            }
                        }
                    }
                    console.log('=====================================');
                }
            } catch (error) {
                const errorMsg = error.message || 'خطأ غير معروف';
                safeError('❌ خطأ في تسجيل الدخول:', error);
                safeError('❌ تفاصيل الخطأ:', {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                });
                showNotification('حدث خطأ أثناء تسجيل الدخول: ' + errorMsg, 'error');
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }
            }
        });
    }
    
    // تهيئة زر إظهار/إخفاء كلمة المرور
    const passwordToggleBtn = document.getElementById('password-toggle-btn');
    if (passwordToggleBtn) {
        const newBtn = passwordToggleBtn.cloneNode(true);
        passwordToggleBtn.parentNode.replaceChild(newBtn, passwordToggleBtn);
        
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            if (typeof UI !== 'undefined' && UI.togglePasswordVisibility) {
                UI.togglePasswordVisibility();
            }
        });
    }
    
    // تهيئة رابط استعادة كلمة المرور
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    if (forgotPasswordLink) {
        const newLink = forgotPasswordLink.cloneNode(true);
        forgotPasswordLink.parentNode.replaceChild(newLink, forgotPasswordLink);
        
        newLink.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            if (typeof UI !== 'undefined' && UI.showForgotPasswordModal) {
                UI.showForgotPasswordModal();
            }
        });
    }
    
    // تهيئة زر المساعدة
    const helpBtn = document.getElementById('help-btn');
    if (helpBtn) {
        helpBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof UI !== 'undefined' && UI.showHelpModal) {
                UI.showHelpModal();
            }
        });
    }
    
    // تحميل بيانات "تذكرني" إن وجدت
    try {
        const rememberedUser = localStorage.getItem('hse_remember_user');
        if (rememberedUser) {
            const userData = JSON.parse(rememberedUser);
            const usernameInput = document.getElementById('username');
            const rememberCheckbox = document.getElementById('remember-me');
            
            if (usernameInput && userData.email) {
                usernameInput.value = userData.email;
            }
            if (rememberCheckbox) {
                rememberCheckbox.checked = true;
            }
        }
    } catch (error) {
        safeWarn('⚠ خطأ في تحميل بيانات "تذكرني":', error);
    }
    
    safeLog('✅ تم تهيئة أحداث تسجيل الدخول بنجاح');
}

// ===== تهيئة عند تحميل الصفحة =====
let loginEventsInitialized = false; // Flag لمنع التهيئة المتكررة

function waitForAppJS() {
    // التحقق من تحميل app.js
    if (typeof Auth !== 'undefined' && typeof Notification !== 'undefined') {
        // app.js محمل - تهيئة الأحداث (مرة واحدة فقط)
        if (!loginEventsInitialized) {
            loginEventsInitialized = true;
            initLoginEvents();
            return true;
        }
        return true; // تم التهيئة بالفعل
    }
    return false;
}

// محاولة التهيئة عند تحميل DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        // محاولة فورية
        if (!waitForAppJS()) {
            // انتظار تحميل app.js
            let attempts = 0;
            const maxAttempts = 100; // 10 ثواني كحد أقصى
            const checkInterval = setInterval(function() {
                attempts++;
                if (waitForAppJS() || attempts >= maxAttempts) {
                    clearInterval(checkInterval);
                    if (attempts >= maxAttempts && typeof Auth === 'undefined') {
                        safeError('⚠ تحذير: لم يتم تحميل app.js بعد ' + maxAttempts + ' محاولة');
                    }
                }
            }, 100);
        }
    });
} else {
    // DOM محمل بالفعل - محاولة فورية
    if (!waitForAppJS()) {
        // انتظار تحميل app.js
        let attempts = 0;
        const maxAttempts = 100;
        const checkInterval = setInterval(function() {
            attempts++;
            if (waitForAppJS() || attempts >= maxAttempts) {
                clearInterval(checkInterval);
                if (attempts >= maxAttempts && typeof Auth === 'undefined') {
                    safeError('⚠ تحذير: لم يتم تحميل app.js بعد ' + maxAttempts + ' محاولة');
                }
            }
        }, 100);
    }
}

// إضافة دالة hideLoginScreen إذا لم تكن موجودة
if (typeof UI !== 'undefined' && !UI.hideLoginScreen) {
    UI.hideLoginScreen = function() {
        const loginScreen = document.getElementById('login-screen');
        const mainApp = document.getElementById('main-app');
        
        if (loginScreen) {
            loginScreen.style.display = 'none';
        }
        if (mainApp) {
            mainApp.style.display = 'block';
        }
        document.body.classList.add('app-active');
        
        // تحميل البيانات بعد تسجيل الدخول
        if (typeof App !== 'undefined' && App.load) {
            App.load();
        }
    };
}

