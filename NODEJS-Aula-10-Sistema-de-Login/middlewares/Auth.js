// Este middleware será invocado a cada requisição do usuário em rotas específicas para checar sua autenticação

function Auth(req, res, next) {
    //Verificando se a sessão de usuário existe
    if(req.session.user != undefined) {
        //Prossiga
        next();
    } else {
        //Chama a página de login
        res.render("login");
    }
}

export default Auth;