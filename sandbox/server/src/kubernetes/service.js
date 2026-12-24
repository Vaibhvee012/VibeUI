
import { k8sApi } from './config.js'

export async function createService(sandboxId) {
  const serviceManifest = {
    apiVersion: 'v1',
    kind: 'Service',
    metadata: {
      name: `sandbox-service-${sandboxId}`,
      labels: {
        app: 'sandbox',
        sandboxId
      }
    },
    spec: {
      selector: {
        app: 'sandbox',
        sandboxId
      },
      ports: [
        {
          name: 'http',
          port: 80,
          targetPort: 5173,
          protocol: 'TCP'
        }
      ],
      type: 'ClusterIP'
    }
  }

  return await k8sApi.createNamespacedService({
    namespace: 'default',
    body: serviceManifest
  })
}
