function register() {
  return new Promise((resolve,reject)=>{

    setTimeout(() => {
      console.log("register here");
      reject();
    }, 1000);
  })
  }

function login() {
  return new Promise((resolve,reject)=>{
  setTimeout(() => {
    console.log("login here");
    reject();
  }, 5000);
   })
}

function getData() {
  return new Promise((resolve,reject)=>{
  setTimeout(() => {
    console.log("fetch data from DB");
    reject();
  }, 4000);
   })
}

function displayData() {
  setTimeout(() => {
    console.log("view user Data");
  }, 6000);
}

 async function test(){
  try{
    await register();
    await login();
    await getData();
    displayData();
  }
  catch(err){
    console.log("error",err)
  }
}
test();
console.log("Call Another Application");

