const express = require('express');
const { body, query, validationResult } = require('express-validator');
const Plant = require('../models/Plant');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/plants
// @desc    Obtenir toutes les plantes avec filtres
// @access  Public
router.get('/', [
  query('category').optional().isIn(['Tête', 'Bras', 'Pieds']),
  query('search').optional().isLength({ min: 1, max: 100 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], optionalAuth, async (req, res) => {
  try {
    // Validation des paramètres
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Paramètres invalides',
        errors: errors.array()
      });
    }

    const { category, search, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    // Construction de la requête
    let query = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$text = { $search: search };
    }

    // Récupération des plantes
    const plants = await Plant.find(query)
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Plant.countDocuments(query);

    res.json({
      success: true,
      data: {
        plants,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: parseInt(limit)
        }
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des plantes:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des plantes'
    });
  }
});

// @route   GET /api/plants/:id
// @desc    Obtenir une plante par ID
// @access  Public
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id)
      .populate('author', 'username avatar')
      .where('isActive').equals(true);

    if (!plant) {
      return res.status(404).json({
        success: false,
        message: 'Plante non trouvée'
      });
    }

    // Incrémenter les vues si l'utilisateur n'est pas l'auteur
    if (!req.user || req.user._id.toString() !== plant.author._id.toString()) {
      await plant.incrementViews();
    }

    res.json({
      success: true,
      data: { plant }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération de la plante:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de la plante'
    });
  }
});

// @route   POST /api/plants
// @desc    Créer une nouvelle plante
// @access  Private
router.post('/', authenticateToken, [
  body('name')
    .notEmpty()
    .withMessage('Le nom de la plante est requis')
    .isLength({ max: 100 })
    .withMessage('Le nom ne peut pas dépasser 100 caractères'),
  body('description')
    .notEmpty()
    .withMessage('La description est requise')
    .isLength({ max: 1000 })
    .withMessage('La description ne peut pas dépasser 1000 caractères'),
  body('category')
    .isIn(['Tête', 'Bras', 'Pieds'])
    .withMessage('La catégorie doit être Tête, Bras ou Pieds'),
  body('imageUrl')
    .optional()
    .isURL()
    .withMessage('URL d\'image invalide'),
  body('benefits')
    .optional()
    .isArray()
    .withMessage('Les bénéfices doivent être un tableau'),
  body('usage')
    .optional()
    .isLength({ max: 500 })
    .withMessage('L\'usage ne peut pas dépasser 500 caractères'),
  body('precautions')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Les précautions ne peuvent pas dépasser 500 caractères')
], async (req, res) => {
  try {
    // Validation des données
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors: errors.array()
      });
    }

    const plantData = {
      ...req.body,
      author: req.user._id
    };

    const plant = new Plant(plantData);
    await plant.save();

    await plant.populate('author', 'username avatar');

    res.status(201).json({
      success: true,
      message: 'Plante créée avec succès',
      data: { plant }
    });

  } catch (error) {
    console.error('Erreur lors de la création de la plante:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la plante'
    });
  }
});

// @route   PUT /api/plants/:id
// @desc    Mettre à jour une plante
// @access  Private (auteur seulement)
router.put('/:id', authenticateToken, [
  body('name')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Le nom ne peut pas dépasser 100 caractères'),
  body('description')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('La description ne peut pas dépasser 1000 caractères'),
  body('category')
    .optional()
    .isIn(['Tête', 'Bras', 'Pieds'])
    .withMessage('La catégorie doit être Tête, Bras ou Pieds'),
  body('imageUrl')
    .optional()
    .isURL()
    .withMessage('URL d\'image invalide')
], async (req, res) => {
  try {
    // Validation des données
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors: errors.array()
      });
    }

    const plant = await Plant.findById(req.params.id);

    if (!plant) {
      return res.status(404).json({
        success: false,
        message: 'Plante non trouvée'
      });
    }

    // Vérifier que l'utilisateur est l'auteur
    if (plant.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à modifier cette plante'
      });
    }

    // Mettre à jour la plante
    Object.assign(plant, req.body);
    await plant.save();

    await plant.populate('author', 'username avatar');

    res.json({
      success: true,
      message: 'Plante mise à jour avec succès',
      data: { plant }
    });

  } catch (error) {
    console.error('Erreur lors de la mise à jour de la plante:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de la plante'
    });
  }
});

// @route   DELETE /api/plants/:id
// @desc    Supprimer une plante
// @access  Private (auteur seulement)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id);

    if (!plant) {
      return res.status(404).json({
        success: false,
        message: 'Plante non trouvée'
      });
    }

    // Vérifier que l'utilisateur est l'auteur
    if (plant.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à supprimer cette plante'
      });
    }

    // Désactiver la plante au lieu de la supprimer
    plant.isActive = false;
    await plant.save();

    res.json({
      success: true,
      message: 'Plante supprimée avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la suppression de la plante:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression de la plante'
    });
  }
});

// @route   POST /api/plants/:id/like
// @desc    Aimer/Ne plus aimer une plante
// @access  Private
router.post('/:id/like', authenticateToken, async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id);

    if (!plant) {
      return res.status(404).json({
        success: false,
        message: 'Plante non trouvée'
      });
    }

    const isLiked = plant.toggleLike(req.user._id);
    await plant.save();

    res.json({
      success: true,
      message: isLiked ? 'Plante aimée' : 'Like retiré',
      data: {
        isLiked,
        likesCount: plant.likes.length
      }
    });

  } catch (error) {
    console.error('Erreur lors du like:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du like'
    });
  }
});

// @route   GET /api/plants/categories
// @desc    Obtenir toutes les catégories disponibles
// @access  Public
router.get('/categories', (req, res) => {
  res.json({
    success: true,
    data: {
      categories: ['Tête', 'Bras', 'Pieds']
    }
  });
});

module.exports = router;
