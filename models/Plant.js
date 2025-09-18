const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom de la plante est requis'],
    trim: true,
    maxlength: [100, 'Le nom ne peut pas dépasser 100 caractères']
  },
  description: {
    type: String,
    required: [true, 'La description est requise'],
    maxlength: [1000, 'La description ne peut pas dépasser 1000 caractères']
  },
  category: {
    type: String,
    required: [true, 'La catégorie est requise'],
    enum: {
      values: ['Tête', 'Bras', 'Pieds'],
      message: 'La catégorie doit être Tête, Bras ou Pieds'
    }
  },
  imageUrl: {
    type: String,
    default: '',
    validate: {
      validator: function(v) {
        return v === '' || /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(v);
      },
      message: 'URL d\'image invalide'
    }
  },
  benefits: [{
    type: String,
    maxlength: [200, 'Chaque bénéfice ne peut pas dépasser 200 caractères']
  }],
  usage: {
    type: String,
    maxlength: [500, 'L\'usage ne peut pas dépasser 500 caractères']
  },
  precautions: {
    type: String,
    maxlength: [500, 'Les précautions ne peuvent pas dépasser 500 caractères']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index pour la recherche
plantSchema.index({ name: 'text', description: 'text' });
plantSchema.index({ category: 1 });
plantSchema.index({ author: 1 });
plantSchema.index({ createdAt: -1 });

// Méthode pour incrémenter les vues
plantSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Méthode pour ajouter/retirer un like
plantSchema.methods.toggleLike = function(userId) {
  const likeIndex = this.likes.indexOf(userId);
  if (likeIndex > -1) {
    this.likes.splice(likeIndex, 1);
    return false; // Like retiré
  } else {
    this.likes.push(userId);
    return true; // Like ajouté
  }
};

module.exports = mongoose.model('Plant', plantSchema);
