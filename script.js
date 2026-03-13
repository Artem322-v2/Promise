// //Задание 1

// function getUserData() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const user = {
//                 name: 'Oleg',
//                 age: 27,
//                 password: 1234,
//             };
//             resolve(user);
//         }, 2000)
//     })
// }

// getUserData()
//     .then((user) => {
//         console.log('Данные пользователя', user);
//         return new Promise ((resolve, reject) =>{
//             setTimeout (() => {
//                 user.city = 'Moscow',
//                 resolve(user)
//             }, 3000)
//        })

//     })
//     .then ((newUserData) => {
//         console.log('Новые данные пользователя', newUserData);
//     })


//Задание 2

// function p1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const data1 = {
//                 name: 'Oleg',
//                 phone: 'Samsung'
//             };
//             resolve(data1);
//         }, 3000)
//     })
// };

// function p2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const data2 = {
//                 name: 'Kurt',
//                 phone: 'Huawei',
//             };
//             resolve(data2);
//         }, 5000)
//     })
// }

// Promise.all([p1(), p2()])

//     .then ((results) => {
//         console.log (results);
//     })

function p1() {
    return new Promise((resolve, reject) => {
        const delay = Math.random() * 4001 + 1000;
        setTimeout(() => {
            const data1 = {
                number: 1,
            };
            resolve(data1);
        }, delay)
    })
};

function p2() {
    return new Promise((resolve, reject) => {
        const delay = Math.random() * 4001 + 1000;
        setTimeout(() => {
            const data2 = {
                number: 2,
            };
            resolve(data2);
        }, delay)
    })
}

Promise.race([p1(), p2()])
    .then ((result) => {
        console.log(result);
    })