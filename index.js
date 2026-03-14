
const express = require("express");
const cors = require("cors");
const db = require("./src/db");
const app = express();

app.listen(10, () =>
    console.log("API ESTA RODANDO EM http://localhost:10")
); 
 
app.use(cors());

 
app.use(express.json());



app.get("/usuarios", async (req, res) => {
    try{
        

        const [rows] = await db.query("select * from tbteste;");

        
        res.json(rows);

    }  catch (err) {
        res.status(500).json({
            erro: "ERRO AO LISTAR OS USUÁRIOS",
            detalhe: err.message
        });
    }
});





app.get("/usuarios/:id", async (req, res) => {
    try{
        
        const {id} = req.params

        
        const [rows] = await db.query ("SELECT * FROM tbteste where id = ?;", [id]);

       

        if(rows.length === 0){
            return res.status(404).json({
                erro: "USUÁRIO NÃO ENCONTRADO"
            });
        }
    
        res.json(rows[0]);


    }catch(err){
        res.status(500).json({
            erro: "Erro ao buscar usuario",
            detalhe: err.message
        })
    }
});

app.post("/usuarios", async (req, res) => {
    try{

        const {nome, email, contato, senha} = req.body;
        
        if(!nome || !contato){
            return res.status(400).json({
                erro: "NOME E CONTATO SÃO OBRIGATÓRIOS"
            });
        }

       
        const [result] = await db.query("INSERT INTO tbteste (Nome, Email, Contato, Senha) VALUES (?,?,?,?);",
            [nome, email, contato, senha]);
            res.status(201).json({
                mensagem: "USUÁRIO CRIADO COM SUCESSO",
                id: result.insertId
            });
    }catch(err){
        res.status(500).json({
            erro: "Erro ao inserir usuário",
            detalhe: err.message
        })
    }
})

app.post("/produtos", async (req, res) => {
    try{

        const {produto, loot, estoque} = req.body;
       
        if(!produto || !loot){
            return res.status(400).json({
                erro: "PRODUTO E LOTE SÃO NECESSÁRIOS"
            });
        }

        
        const [result] = await db.query("INSERT INTO tbproduto (Produto, Loot, Estoque) (?,?,?):",
            [produto, loot, estoque]);
            res.status(201).json({
                mensagem: "PRODUTO CRIADO COM SUCESSO",
                id: result.insertId
            });
    }catch(err){
        res.status(500).json({
            erro: "Erro ao inserir PRODUTO",
            detalhe: err.message
        })
    }
})


app.put("/usuarios/:id", async (req, res)=>{
    try{
        const {id} = req.params;

        const {nome, contato } = req.body;

        if(!nome || !contato){
            return res.status(400).json({
                erro: "Nome e Contato obrigatórios"
            });
        }

        const [result] = await db.query("UPDATE tbteste SET id = ?, nome = ?, contato = ?;",
            [id, nome, contato]
        );

        if(result.affectedRows === 0){
            return res.status(404).json({
                erro: "Usuario não encontrado"
            });
        }
        res.json({
            message: "Usuario atualizado com sucesso"
        })
    }catch(err){
        res.status(500).json({
            erro: "erro ao atualizar usuario",
            detalhe: err.mensage
        })
    }
});


app.delete("usuarios/:id", async (req, res) => {
    try {
        const {id} = req.params;

        const [result] = await db.query("DELETE from tbteste where id = ?", [id]);

        if(result.affectedRows === 0){
            return res.status(400).json({
                erro: "Usuario não encontrado para deletar"
            });
        }
        res.json({
            mensage: "Usuario deletado com sucesso"
        });
    }catch(err){
        res.status(500).json({
            erro: "erro ao deletar usuario",
            detalhe: err.mensage
        })
    }

})