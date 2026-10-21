// Rota de Login
import express from "express";
import bcrypt from "bcrypt";
import Usuario from "../models/Usuario.js";
import Auth from "../middlewares/Auth.js";
const router = express.Router();

//ROTA LOGIN
router.get("/login", (req, res) => {
    res.render("login", {
        loggedOut: true,
    });
});

// Rota Cadastro
router.get("/cadastro", (req, res) => {
    res.render("cadastro");
});

// Rota Logout
router.get("/logout", (req, res) => {
    req.session.user = undefined; // Limpa a sessão
    res.redirect("/");
})

// Rota de Cadastrar novo usuario
router.post("/cadastro/novo", (req, res) => {
    // Coletar os dados do formulário
    const email = req.body.email;
    const password = req.body.password;
    // Verificando se o usuário já existe
    Usuario.findOne({ where: { email: email } }).then((usuario) => {
        // Usuario não encontrado
        if (usuario == undefined) {
            // Cadastra o usuario
            // Gerando hash de senha
            const salt = bcrypt.genSaltSync(10);
            const hash = bcrypt.hashSync(password, salt);
            // Enviando para o banco de dados
            Usuario.create({
                email: email,
                password: hash,
            }).then(() => {
                res.redirect("/login");
            }).catch(error => {
                console.log(`Erro ao realizar login. Erro: ${error}`);
            });
        } else {
            res.send(`Usuário já cadastrado! <br>
                Verifique os dados e tente novamente. <br>
                <a href="/login">Voltar</a>`);
        };
    });
});

router.post("/autenticar", (req, res) => {
    // Coleta os dados do formulário
    const email = req.body.email;
    const password = req.body.password;
    // Busca usuario com email igual no banco de dados
    Usuario.findOne({where: {email:email}}).then(Usuario => {
        // Se o usuario existir
        if (Usuario != undefined) {
            const senhaCorreta = bcrypt.compareSync(password, Usuario.password);
            // Se a senha for válida
            if (senhaCorreta) {
                req.session.user = {
                    id: Usuario.id,
                    email: Usuario.email,
                };
                res.redirect("/");
            } else {
                res.send(`Senha inválida <br>
                Verifique os dados e tente novamente. <br>
                <a href="/login">Voltar</a>`);
            };
        } else {
            res.send(`Usuário não existe! <br>
                Verifique os dados e tente novamente. <br>
                <a href="/login">Voltar</a>`);
        };
    });
});

router.get("/login");
export default router;

