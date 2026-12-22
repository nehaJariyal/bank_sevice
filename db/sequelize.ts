import { Sequelize } from 'sequelize';

 

const dialect=' '
const host= ' '
const username= ' '
const password= ' '
const port=  



const sequelize = new Sequelize(`${dialect}://${username}:${password}@${host}:${port}`);

  const createDatabase = async () => {
    try {
      
      await sequelize.authenticate();
      console.log('Connection has been established successfully.');
  
       
      await sequelize.query('CREATE DATABASE IF NOT EXISTS bank_service;');
      console.log('Database "bank_service" created  successfully');
  
      
      await sequelize.close();
    } catch (error) {
      console.error('Unable to connect to the database:', error);
    }
  };
  
  createDatabase();




export default sequelize;
