import type { NextFunction, Request, Response } from "express";
import fs from 'fs';

const logger = ((req: Request, res: Response, next: NextFunction) => {
    const log = `\n Method : ${req.method}  |  URL : ${req.url}  |  Time : ${Date.now()}`;
    fs.appendFile("logger.text", log, (err) => {
        
    })

    next();
})

export default logger;