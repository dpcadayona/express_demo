import needle from "needle";

needle.post(
    "http://localhost:3000/signin",
    {
        "username" : "jjbawaganIII",
        "password" : "komputersayns"
    },
    (err, res) => {
        console.log(res.body);
    }
);