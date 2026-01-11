require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

// Debug: Verifique se as variáveis estão sendo carregadas
console.log('📍 Supabase URL:', supabaseUrl);
console.log('🔑 Supabase Key existe?', supabaseKey ? 'Sim' : 'Não');

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ ERRO: Variáveis de ambiente não configuradas!');
  console.error('Verifique se o arquivo .env existe e está correto.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Teste de conexão
async function testarConexao() {
  try {
    console.log('🔄 Testando conexão com Supabase...');
    
    // Tenta listar as tabelas disponíveis
    const { data, error } = await supabase
      .from('tb_pacientes')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error('❌ Erro na query:', error.message);
      console.error('Detalhes:', error);
      return;
    }
    
    console.log('✅ Conectado ao Supabase com sucesso!');
    console.log('📊 Tabela pacientes encontrada');
  } catch (err) {
    console.error('❌ Erro ao conectar no Supabase:', err.message);
    console.error('Stack:', err);
  }
}

testarConexao();

module.exports = supabase;