const fun = async() => {
    const res = await fun1("Hello");
    console.log(res);
};

function fun1(text) {
    return new Promise((resolve, reject) => {
        resolve(text);
    });
}

fun();