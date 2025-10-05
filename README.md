# Kafka Learning Project - Billing Microservice

A NestJS microservice project designed to learn Apache Kafka integration patterns, focusing on event-driven architecture and inter-service communication.

## 🎯 Project Overview

This project demonstrates how to build a **billing microservice** that:
- Consumes order creation events from Kafka
- Communicates with an authentication service
- Implements event-driven architecture patterns
- Uses NestJS microservices with Kafka transport


## 🚀 Features

- **Event Consumption**: Listens for `order_created` events via Kafka
- **Service Communication**: Communicates with auth service using Kafka
- **Event-Driven Architecture**: Implements fire-and-forget event patterns
- **TypeScript**: Full TypeScript support with proper typing
- **NestJS Microservices**: Built with NestJS microservices framework

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm**
- **Apache Kafka** running locally on `localhost:9092`
- **Zookeeper** (if using Kafka < 2.8)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd billing
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start Kafka** (if not already running)
   ```bash
   # Start Zookeeper (if needed)
   bin/zookeeper-server-start.sh config/zookeeper.properties
   
   # Start Kafka
   bin/kafka-server-start.sh config/server.properties
   ```

## 🏃‍♂️ Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

### Debug Mode
```bash
npm run start:debug
```

## 📁 Project Structure

```
src/
├── app.controller.ts      # Main controller handling Kafka events
├── app.service.ts         # Business logic for order processing
├── app.module.ts          # Application module configuration
├── main.ts               # Application bootstrap
├── dtos/                 # Data Transfer Objects
│   ├── get-user-request.dto.ts
│   └── handle-order-created.dto.ts
└── events/               # Event definitions
    └── order-created.event.ts
```

## 🔧 Configuration

### Kafka Configuration
The service is configured to connect to Kafka with the following settings:

```typescript
{
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'billing-consumer',
    },
  },
}
```

### Environment Variables
You can customize the Kafka connection by setting environment variables:

```bash
KAFKA_BROKERS=localhost:9092
KAFKA_GROUP_ID=billing-consumer
```

## 📡 API Endpoints

This microservice doesn't expose HTTP endpoints. Instead, it:

1. **Consumes Events**: Listens for `order_created` events
2. **Sends Messages**: Communicates with auth service via `get_user` pattern

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

## 📚 Learning Concepts

### 1. MessagePattern vs EventPattern

**@MessagePattern**: Request-response communication
```typescript
@MessagePattern('get_user')
getUser(data: GetUserRequestDto) {
  // Process request and return response
  return this.userService.findUser(data.userId);
}
```

**@EventPattern**: Fire-and-forget events
```typescript
@EventPattern('order_created')
handleOrderCreated(data: OrderCreatedEvent) {
  // Process event without sending response
  this.billingService.processOrder(data);
}
```

### 2. Kafka Consumer Groups
- **Consumer Group**: `billing-consumer`
- **Purpose**: Ensures message distribution and fault tolerance
- **Scaling**: Multiple instances can run in the same consumer group

### 3. Event-Driven Architecture
- **Decoupling**: Services communicate through events, not direct calls
- **Scalability**: Easy to add new consumers without modifying producers
- **Resilience**: Failed consumers don't affect the entire system

## 🔍 Key Files Explained

### `app.controller.ts`
- Handles incoming Kafka events
- Uses `@MessagePattern` for request-response
- Implements `OnModuleInit` for subscription setup

### `app.service.ts`
- Contains business logic
- Communicates with external services
- Processes order creation events

### `main.ts`
- Bootstraps the microservice
- Configures Kafka transport
- Sets up consumer group

## 🐛 Troubleshooting

### Common Issues

1. **Kafka Connection Failed**
   ```
   Error: connect ECONNREFUSED 127.0.0.1:9092
   ```
   **Solution**: Ensure Kafka is running on `localhost:9092`

2. **Consumer Group Issues**
   ```
   Error: Consumer group already exists
   ```
   **Solution**: Change the `groupId` in configuration

3. **Topic Not Found**
   ```
   Error: Topic 'order_created' not found
   ```
   **Solution**: Create the topic or ensure the producer is running

### Debug Commands

```bash
# List Kafka topics
kafka-topics.sh --list --bootstrap-server localhost:9092

# Create a topic
kafka-topics.sh --create --topic order_created --bootstrap-server localhost:9092

# Consume messages from a topic
kafka-console-consumer.sh --topic order_created --bootstrap-server localhost:9092
```

## 🚀 Next Steps

To extend this learning project:

1. **Add More Events**: Implement `order_cancelled`, `payment_processed`
2. **Error Handling**: Add retry mechanisms and dead letter queues
3. **Monitoring**: Integrate with monitoring tools (Prometheus, Grafana)
4. **Testing**: Add integration tests with testcontainers
5. **Security**: Implement authentication and authorization
6. **Persistence**: Add database integration for storing billing data

## 📖 Additional Resources

- [NestJS Microservices Documentation](https://docs.nestjs.com/microservices/basics)
- [Apache Kafka Documentation](https://kafka.apache.org/documentation/)
- [KafkaJS Documentation](https://kafka.js.org/)
- [Event-Driven Architecture Patterns](https://microservices.io/patterns/data/event-driven-architecture.html)

## 🤝 Contributing

This is a learning project. Feel free to:
- Add new features
- Improve documentation
- Fix bugs
- Share your learnings

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed.

---

**Happy Learning! 🎉**

*This project demonstrates real-world microservices patterns using Kafka and NestJS. Use it as a foundation to build more complex event-driven systems.*