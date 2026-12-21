/*
 * Copyright 2026 Harness Inc. All rights reserved.
 * Use of this source code is governed by the PolyForm Shield 1.0.0 license
 * that can be found in the licenses directory at the root of this repository, also available at
 * https://polyformproject.org/wp-content/uploads/2020/06/PolyForm-Shield-1.0.0.txt.
 */

import { HarnessIcons } from './HarnessIcons'

describe('HarnessIcons', () => {
  test('registers the ai-sre-with-dark-text icon', () => {
    expect(HarnessIcons['ai-sre-with-dark-text']).toBeDefined()
  })

  test('registers the clickhouse icon', () => {
    expect(HarnessIcons.clickhouse).toBeDefined()
  })

  test('registers the netlify icon', () => {
    expect(HarnessIcons.netlify).toBeDefined()
  })

  test('registers the vegaload logo', () => {
    expect(HarnessIcons['vegaload-logo']).toBeDefined()
  })

  test('registers the vercel step icons', () => {
    expect(HarnessIcons['vercel-rollback']).toBeDefined()
    expect(HarnessIcons['vercel-fetch-edge-config']).toBeDefined()
    expect(HarnessIcons['vercel-update-edge-config']).toBeDefined()
  })
})
