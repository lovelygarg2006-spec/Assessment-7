//Q-1
// const promise = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve("Hello World")
//     }, 2000);
// })
// promise.then(console.log)

//Q-2
// const promise = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("Server Down")
//     },3000)
// })
// promise.catch(console.log)

//Q-3
//  const promise = new Promise((resolve,reject)=>{
//     let success = Math.random() > 0.5 ;
//     if(success){
//         resolve("success");
//     }else{
//         reject("failed");
//     }
// })
// promise.then((data)=>{
//     console.log(data);
// }).catch((error)=>{
//     console.log(error)
// })

//Q-4
// const promise = new Promise((resolve, reject) => {

//     let age = 18;
//     if(age >= 18){
//         resolve("You can vote");
//     }else{
//         reject("You are not eligible");
//     }
// });
// promise
// .then((data)=>{
//     console.log(data);
// })
// .catch((error)=>{
//     console.log(error);
// });

 //Q7.
// function withdraw(balance, amount) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (amount > balance) reject("Insufficient balance");
//             else resolve("Withdrawal successful: " + amount);
//         }, 1000);
//     });
// }
// withdraw(5000, 2000).then(console.log).catch(console.log);

//Q-9
// function getUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ id: 1, name: "Ram", city: "Panipat" });
//         }, 1000);
//     });
// }
// getUser().then(console.log);

//Q-11
// Promise.resolve(10)
// .then((num)=>{
//     console.log(num);
//     return 20;
// })
// .then((num)=>{
//     console.log(num);
//     return 40;
// })
// .then((num)=>{
//     console.log(num);
//     return 80;
// })
// .then((num)=>{
//     console.log(num);
// });

//Q-12
// Promise.resolve("Ram")
// .then((name)=>{
//     console.log(name);
//     return "RAM";
// })
// .then((name)=>{
//     console.log(name);
//     return "RAM MOHAN";
// })
// .then((name)=>{
//     console.log(name);
//     return "RAM MOHAN DIXIT";
// })
// .then((name)=>{
//     console.log(name);
// });

//Q-13
// Promise.resolve(1000)
// .then((product)=>{
//     console.log(product);
//     return "Add GST";
// })
// .then((product)=>{
//     console.log(product);
//     return "Apply Discount";
// })
// .then((product)=>{
//     console.log(product);
//     return "Final prize";
// })
// .then((product)=>{
//     console.log(product);
// });

//Q-14
// Promise.resolve("Login")
// .then((chain)=>{
//     console.log(chain);
//     return "Get User"
// })
// .then((chain)=>{
//     console.log(chain);
//     return "Get Orders"
// })
// .then((chain)=>{
//     console.log(chain);
//     return "Get payment"
// })
// .then((chain)=>{
//     console.log(chain)
// })

//Q-15
// Promise.resolve("Movie Start")
// .then((movie)=>{
//     console.log(movie);
//     return "Choice Seat";
// })
// .then((movie)=>{
//     console.log(movie);
//     return "Make Payment";
// })
// .then((movie)=>{
//     console.log(movie);
//     return "Booking Confirm";
// })
// .then((movie)=>{
//     console.log(movie)
// })

//Q-16
// Promise.resolve("Order Placed")
// .then((order)=>{
//     console.log(order);
//     return "Food Cooked";
// })
// .then((cook)=>{
//     console.log(cook);
//     return "Food Packed";
// })
// .then((pack)=>{
//     console.log(pack);
//     return "Food Delivered";
// })

// .then((delivery)=>{
//     console.log(delivery);
// });

//Q-17
// Promise.resolve("Form submitted")
// .then((college)=>{
//     console.log(college);
//     return "Documents Verified";
// })
// .then((college)=>{
//     console.log(college);
//     return "Fee Paid";
// })
// .then((college)=>{
//     console.log(college);
//     return "Admission Confirmed";
// })
// .then((college)=>{
//     console.log(college)
// })

//Q-18
// Promise.resolve("Train Found")

// .then((train)=>{
//     console.log(train);
//     return "Seat Selected";
// })

// .then((seat)=>{
//     console.log(seat);
//     return "Payment Done";
// })

// .then((payment)=>{
//     console.log(payment);
//     return "Ticket Confirmed";
// })

// .then((ticket)=>{
//     console.log(ticket);
// });

//Q-19
//function delay(value) {
//     return new Promise(resolve => setTimeout(() => resolve(value), 1000));
// }
// delay("Step 1")
//     .then(v => { console.log(v); return delay("Step 2"); })
//     .then(v => { console.log(v); return delay("Step 3"); })
//     .then(v => console.log(v));

// Q20.
// Promise.resolve(1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(n => n + 1)
//     .then(console.log);

//Q-21
// Promise.resolve("Start")
// .then((data)=>{
//     console.log(data);
//     throw new Error("Something went wrong");
// })
// .then(()=>{
//     console.log("Next step");
// })
// .catch((error)=>{
//     console.log("Error:", error.message);
// });

//Q-23
// Promise.resolve("Step1")

// .then((step)=>{
//     console.log(step);
//     return "Step2";
// })

// .then((step)=>{
//     console.log(step);
//     throw new Error("Something went wrong");
// })

// .catch((error)=>{
//     console.log("Catch:", error.message);
// });

//Q23.
// Promise.resolve()
//     .then(() => { console.log("Step1"); })
//     .then(() => { console.log("Step2"); })
//     .then(() => { throw new Error("Error occurred"); })
//     .catch(err => console.log("Catch:", err.message));

// Q24.
// Promise.resolve()
//     .then(() => { throw new Error("Something failed"); })
//     .catch(err => {
//         console.log("Recovered from:", err.message);
//         return "default value";
//     })
//     .then(val => console.log("Continuing with:", val));

// Q25.
// Promise.resolve()
//     .then(() => { throw new Error("First error"); })
//     .catch(err => {
//         console.log("Catch 1:", err.message);
//         throw new Error("Second error");
//     })
//     .catch(err => console.log("Catch 2:", err.message))
//     .catch(err => console.log("Catch 3 - SKIPPED"));
// // Output: Catch 1: First error
// //         Catch 2: Second error

// Q26.
// function greetCallback(name, callback) {
//     callback("Hello " + name);
// }
// function greetPromise(name) {
//     return new Promise(resolve => {
//         greetCallback(name, resolve);
//     });
// }
// greetPromise("Ram").then(console.log);

// Q27.
// function calculateCallback(a, b, callback) {
//     callback(a + b);
// }
// function calculatePromise(a, b) {
//     return new Promise(resolve => {
//         calculateCallback(a, b, resolve);
//     });
// }
// calculatePromise(5, 10).then(console.log);

// Q28.
// function loginCallback(user, pass, callback) {
//     if (user === "admin" && pass === "1234") callback(null, "Login success");
//     else callback("Invalid credentials", null);
// }
// function loginPromise(user, pass) {
//     return new Promise((resolve, reject) => {
//         loginCallback(user, pass, (err, result) => {
//             if (err) reject(err);
//             else resolve(result);
//         });
//     });
// }
// loginPromise("admin", "1234").then(console.log).catch(console.log);

// Q29.
// function downloadCallback(callback) {
//     setTimeout(() => callback(null, "File downloaded"), 2000);
// }
// function downloadPromise() {
//     return new Promise((resolve, reject) => {
//         downloadCallback((err, result) => {
//             if (err) reject(err);
//             else resolve(result);
//         });
//     });
// }
// downloadPromise().then(console.log);

// Q30.
// function weatherCallback(city, callback) {
//     setTimeout(() => callback(null, { city, temp: "30°C" }), 1500);
// }
// function weatherPromise(city) {
//     return new Promise((resolve, reject) => {
//         weatherCallback(city, (err, data) => {
//             if (err) reject(err);
//             else resolve(data);
//         });
//     });
// }
// weatherPromise("Delhi").then(console.log);

// Q32.
// function delayedPromise(value, ms) {
//     return new Promise(resolve => setTimeout(() => resolve(value), ms));
// }
// Promise.all([
//     delayedPromise("P1", 1000),
//     delayedPromise("P2", 2000),
//     delayedPromise("P3", 500),
//     delayedPromise("P4", 1500),
//     delayedPromise("P5", 3000)
// ]).then(console.log);

// Q33.
// Promise.all([
//     Promise.resolve("Success1"),
//     Promise.reject("Failed!"),
//     Promise.resolve("Success2")
// ]).then(console.log).catch(console.log);
// // Output: Failed!
// // (Promise.all rejects immediately if ANY promise rejects)

// Q34.
// function fetchUsers() { return Promise.resolve(["User1", "User2"]); }
// function fetchStats() { return Promise.resolve({ visits: 100 }); }
// function fetchNotifications() { return Promise.resolve(["Notif1"]); }
// Promise.all([fetchUsers(), fetchStats(), fetchNotifications()])
//     .then(([users, stats, notifications]) => {
//         console.log("Dashboard loaded:", { users, stats, notifications });
//     })
//     .catch(err => console.log("Dashboard failed:", err));

// Q35.
// function downloadFile(name, ms) {
//     return new Promise(resolve => setTimeout(() => resolve(name + " downloaded"), ms));
// }
// Promise.all([
//     downloadFile("file1.pdf", 1000),
//     downloadFile("file2.pdf", 2000),
//     downloadFile("file3.pdf", 1500)
// ]).then(results => results.forEach(r => console.log(r)));

// Q36.
// Promise.allSettled([
//     Promise.resolve("Success1"),
//     Promise.resolve("Success2"),
//     Promise.resolve("Success3"),
//     Promise.reject("Fail1"),
//     Promise.reject("Fail2")
// ]).then(console.log);
// // Output: [
// //   { status: 'fulfilled', value: 'Success1' },
// //   { status: 'fulfilled', value: 'Success2' },
// //   { status: 'fulfilled', value: 'Success3' },
// //   { status: 'rejected', reason: 'Fail1' },
// //   { status: 'rejected', reason: 'Fail2' }
// // ]

 // Q39-A.
// function server(name, ms) {
//     return new Promise(resolve => setTimeout(() => resolve(name + " responded"), ms));
// }
// Promise.race([
//     server("Server1", 5000),
//     server("Server2", 2000),
//     server("Server3", 1000)
// ]).then(console.log);
// // Output: Server3 responded   (fastest wins)

// Q39-B.
// function server(name, shouldReject, ms) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             shouldReject ? reject(name + " failed") : resolve(name + " succeeded");
//         }, ms);
//     });
// }
// Promise.any([
//     server("Server1", true, 1000),
//     server("Server2", true, 1500),
//     server("Server3", false, 2000)
// ]).then(console.log).catch(console.log);
// // Output: Server3 succeeded   (first fulfilled, ignores earlier rejections)

// Q40. FINAL BOSS — Food Delivery System
// function login() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             Math.random() > 0.1 ? resolve("Login successful") : reject("Login failed");
//         }, 500);
//     });
// }
// function fetchUser() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve({ id: 1, name: "Vivek" }), 500);
//     });
// }
// function fetchRestaurants() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             Math.random() > 0.1 ? resolve(["Domino's", "KFC", "McDonald's"]) : reject("Could not fetch restaurants");
//         }, 700);
//     });
// }
// function fetchMenu(restaurant) {
//     return new Promise(resolve => {
//         setTimeout(() => resolve(["Pizza", "Burger", "Fries"]), 500);
//     });
// }
// function placeOrder(menu) {
//     return new Promise(resolve => {
//         setTimeout(() => resolve({ orderId: 101, items: menu[0] }), 700);
//     });
// }
// function processPayment(order) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             Math.random() > 0.1 ? resolve("Payment successful") : reject("Payment failed");
//         }, 800);
//     });
// }
// function generateInvoice(order) {
//     return new Promise(resolve => {
//         setTimeout(() => resolve("Invoice #" + order.orderId), 400);
//     });
// }
// function sendEmail(invoice) {
//     return new Promise(resolve => {
//         setTimeout(() => resolve("Email sent with " + invoice), 400);
//     });
// }
// function trackOrder() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve("Order is on the way"), 600);
//     });
// }
// function deliverOrder() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve("Order delivered!"), 1000);
//     });
// }
//
// login()
//     .then(msg => { console.log(msg); return fetchUser(); })
//     .then(user => { console.log("User:", user); return fetchRestaurants(); })
//     .then(restaurants => { console.log("Restaurants:", restaurants); return fetchMenu(restaurants[0]); })
//     .then(menu => { console.log("Menu:", menu); return placeOrder(menu); })
//     .then(order => { console.log("Order placed:", order); return processPayment(order).then(msg => ({ order, msg })); })
//     .then(({ order, msg }) => { console.log(msg); return generateInvoice(order); })
//     .then(invoice => { console.log(invoice); return sendEmail(invoice); })
//     .then(emailMsg => { console.log(emailMsg); return trackOrder(); })
//     .then(status => { console.log(status); return deliverOrder(); })
//     .then(final => console.log(final))
//     .catch(err => console.log("Order failed:", err))
//     .finally(() => console.log("Process complete."));

// IQ1.
// A
// B

// IQ2.
// A
// C
// B

// IQ3.
// 25

// IQ4.
// Error

// IQ5.
// Boom

// IQ6.
// 100

// IQ7.
// A
// B

// IQ8.
// [1, 2, 3]

// IQ9.
// Failed

// IQ10.
// Start
// End
// A
// B