const connection = require('../config/database');

exports.listar = (req, res) => {
    const sql = 'SELECT * FROM tb_pacientes ORDER BY id DESC';
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.criar = (req, res) => {
    const dados = req.body;
    const sql = `
        INSERT INTO tb_pacientes 
        (nome, documento, cep, endereco, numero, complemento, bairro, cidade, estado, email, celular, telefone, nome_mae, estado_civil, data_nascimento, observacoes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const valores = [
        dados.nome, dados.documento, dados.cep, dados.endereco, dados.numero, 
        dados.complemento, dados.bairro, dados.cidade, dados.estado, dados.email, 
        dados.celular, dados.telefone, dados.nome_mae, dados.estado_civil, 
        dados.data_nascimento, dados.observacoes
    ];

    connection.query(sql, valores, (err, result) => {
        if (err) {
            console.error('❌ ERRO MYSQL:', err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ message: 'Este documento já está cadastrado.' });
            }
            return res.status(500).json({ message: 'Erro interno ao cadastrar.' });
        }
        res.status(201).json({ message: 'Paciente cadastrado', id: result.insertId });
    });
};

exports.atualizar = (req, res) => {
    const { id } = req.params;
    const dados = req.body;

    const sql = `
        UPDATE tb_pacientes SET
        nome=?, documento=?, cep=?, endereco=?, numero=?, complemento=?, bairro=?, cidade=?, estado=?, 
        email=?, celular=?, telefone=?, nome_mae=?, estado_civil=?, data_nascimento=?, observacoes=?
        WHERE id=?
    `;

    const valores = [
        dados.nome, dados.documento, dados.cep, dados.endereco, dados.numero, 
        dados.complemento, dados.bairro, dados.cidade, dados.estado, dados.email, 
        dados.celular, dados.telefone, dados.nome_mae, dados.estado_civil, 
        dados.data_nascimento, dados.observacoes, id
    ];

    connection.query(sql, valores, (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Paciente atualizado' });
    });
};

exports.deletar = (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM tb_pacientes WHERE id=?';
    connection.query(sql, [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Paciente removido' });
    });
};