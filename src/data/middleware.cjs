module.exports = (req, res, next) => {
  // Autoriser les requêtes cross-origin
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  // Activer le pré-vol pour les requêtes complexes
  if (req.method === 'OPTIONS') {
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    return res.status(200).json({});
  }
  
  // Pour les requêtes POST, ajouter un ID si nécessaire
  if (req.method === 'POST') {
    req.body.id = Date.now().toString();
    req.body.createdAt = new Date().toISOString();
  }
  
  // Pour les requêtes PUT, ajouter une date de mise à jour
  if (req.method === 'PUT' || req.method === 'PATCH') {
    req.body.updatedAt = new Date().toISOString();
  }
  
  next();
};
