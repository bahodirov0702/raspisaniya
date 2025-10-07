const TelegramBot = require('node-telegram-bot-api');

const token = "8372430061:AAH8y4J3mFwi7JLSfEdPhKxOEAcT4Duv-3c"

const bot = new TelegramBot(token, {polling :true});

bot.setMyCommands([
    {
        command : '/start',
        description : 'botga start beriw'
    },
    {
        command : '/dushanba',
        description : 'raspisaniya'
    },
    {
        command : '/seshanba',
        description : 'raspisaniya'
    },
    {
        command : '/chorshanba',
        description : 'raspisaniya'
    },
    {
        command : '/payshanba',
        description : 'raspisaniya'
    },
    {
        command : '/juma',
        description : 'raspisaniya'
    },
    {
        command : '/shanba',
        description : 'raspisaniya'
    }
])

bot.on("message",(msg)=>{
    const text = msg.text
    const chatId = msg.chat.id
    
    if(text === "/start"){
        return  bot.sendMessage(chatId,"Assalomu aleykum bu botda raspisaniyalarni korsangiz boladi")
    }else if(text === "/dushanba"){
        return bot.sendMessage(chatId,"1.kelajak soat 2.algebra 3.algebra 4.adabiyot 5.biologiya 6.informatika 7.rus-tili")
    }else if(text === "/seshanba"){
        return  bot.sendMessage(chatId,"1.CHQBT 2.o'zb tarix 3.huquq 4.algebra 5.fizika")
    }else if(text === "/chorshanba"){
        return  bot.sendMessage(chatId,"1.tarbiya 2.jahon tarix 3.geometriya 4.chqbt 5.adabiyot 6.rus tili 7.jismon")
    }else if(text === "/payshanba"){
        return  bot.sendMessage(chatId,"1.fizika 2.ona-tili 3.kimyo 4.geografiya ")
    }else if(text === "/juma"){
        return  bot.sendMessage(chatId,"1.informatika 2.ona-tili 3.jismin 4.kimyo 5.geometriya ")
    }else if(text === "/shanba"){
        return  bot.sendMessage(chatId,"1.geografiya 2.ingliz-tili 3.algebra 4.biologiya 5.geometriya ")
    }else{
        bot.sendMessage(chatId,"xato malumot")
    }

})