'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('ArticleTags', [
      {
        article_id: 16, // <-- Kontrolli, et see kattub sinu Articles tabeli ID-ga
        tag_id: 1,      // <-- Kontrolli, et see kattub sinu tags tabeli ID-ga
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        article_id: 16,
        tag_id: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        article_id: 17,
        tag_id: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        article_id: 17,
        tag_id: 3,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        article_id: 18,
        tag_id: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        article_id: 18,
        tag_id: 5,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        article_id: 18,
        tag_id: 6,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('ArticleTags', null, {});
  }
};
