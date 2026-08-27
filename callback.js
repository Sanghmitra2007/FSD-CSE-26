function register(cb) {
  setTimeout(() => {
    console.log("register here");
    cb();
  }, 1000);
}

function login(cb) {
  setTimeout(() => {
    console.log("login here");
    cb();
  }, 5000);
}

function getData(cb) {
  setTimeout(() => {
    console.log("fetch data from DB");
    cb();
  }, 4000);
}

function displayData() {
  setTimeout(() => {
    console.log("view user Data");
  }, 6000);
}

// Callback Hell Problem
register(() => {
  login(() => {
    getData(() => {
      displayData();
    });
  });
});

console.log("Call Another Application");

