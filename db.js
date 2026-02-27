var animes = [
    {"anime": "AOT", "mc": "Eren"},
    {"anime": "JJS", "mc": "Itadori"},
    {"anime": "Frieren: BJE", "mc": "Frieren"},
];

var users = [
    {
        "username" : "jjbawaganIII",
        "password" : "komputersayns"
    },
    {
        "username" : "garchito",
        "password" : "shork"
    }

];
//MOCK DB

//FUNCTION TO GET ANIME LIST
const getAnimes = () => {
    return animes;
}

const getUsers = () => {
    return users;
}

export default {
    getAnimes, getUsers
}