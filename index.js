const TelegramApi = require('node-telegram-bot-api')
const {gameOptions,againOptions}= require('./options')

const token = '8203509004:AAHq7067R6BINMQptfMjQ5vjYTAurWS-25M'

const bot = new TelegramApi(token, {polling:true})

const chats = {}



const startGame = async (chatId)=>{
    await bot.sendMessage(chatId,'1 dan 9 gacha son oylayman sen u sonni topishing kerak')
    const randomNumber = Math.floor(Math.random()* 10)
    chats[chatId] = randomNumber;
    await bot.sendMessage(chatId,'Taxmin qiling', gameOptions)
}

bot.setMyCommands([
    {command:'/start',description:'Dastlabki salomlashish'},
    {command:'/info',description:'Foydalanuvchi haqida malumot olish'},
    {command:'/game',description:'Raqamlar oyini taxmin qilish'}
])


const start = ()=>{
    bot.on('message',async msg =>{
        const text = msg.text
        const chatId = msg.chat.id
        if (text === '/start') {
          return bot.sendMessage(chatId,`Salom ${msg.from.first_name} hush kelibsiz telegram botimizga`)
        
        }
        if (text === '/info') {
          return bot.sendMessage(chatId, `sening isming ${msg.from.first_name} ${msg.from.last_name}`)
        }
        
        if (text === '/game') {
          return startGame(chatId)
        }

        return bot.sendMessage(chatId,'men seni tushunmayapman, Yana bir marta urinib koring')

    })    

bot.on('callback_query', async msg=>{
    const data = msg.data;
    const chatId = msg.message.chat.id;
    if (data === '/again') {
        return startGame(chatId)
    }
   if (data === chats[chatId]) {
        return bot.sendMessage(chatId, `Tabriklayman sen oylangan sonni topding${chats[chatId]}`,againOptions)
    } else {
        return bot.sendMessage(chatId, `Afsuski sen oylangan sonni topa olmading, oylangan son ${chats[chatId]}`,againOptions)
    }
})
}

start()