
import { k8sApi } from './config.js'

export async function createPod(sandboxId) {
  const podManifest = {
    apiVersion: 'v1',
    kind: 'Pod',
    metadata: {
      name: `sandbox-pod-${sandboxId}`,
      labels: {
        app: 'sandbox',
        sandboxId
      }
    },
    spec: {
      containers: [
        {
          image: 'template',
          imagePullPolicy: 'IfNotPresent',
          name: 'sandbox-container',
          ports: [
            {
              containerPort: 5173,
              name: 'http'
            }
          ],
          resources: {
            limits: {
              cpu: '500m',
              memory: '1Gi'
            },
            requests: {
              cpu: '250m',
              memory: '512Mi'
            }
          }
        }
      ]
    }
  }

  return await k8sApi.createNamespacedPod({
    namespace: 'default',
    body: podManifest
  })
}
