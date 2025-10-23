import { Logger } from '@aws-lambda-powertools/logger'

const logger = new Logger({ serviceName: '2.28' })

logger.info('hello from logger version 2.28')