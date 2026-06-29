<script lang="ts">
export const meta = { title: 'Tabs', category: 'Navigation' }
</script>

<script setup lang="ts">
import { Tabs } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default (primary)</h3>
      <Tabs default-value="account">
        <Tabs.List>
          <Tabs.Tab value="account">Account</Tabs.Tab>
          <Tabs.Tab value="password">Password</Tabs.Tab>
          <Tabs.Tab value="team">Team</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="account">Manage your account details here.</Tabs.Panel>
        <Tabs.Panel value="password">Change your password here.</Tabs.Panel>
        <Tabs.Panel value="team">Invite and manage team members.</Tabs.Panel>
      </Tabs>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Secondary variant</h3>
      <Tabs default-value="overview" variant="secondary">
        <Tabs.List>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="analytics">Analytics</Tabs.Tab>
          <Tabs.Tab value="reports">Reports</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview">Overview content.</Tabs.Panel>
        <Tabs.Panel value="analytics">Analytics content.</Tabs.Panel>
        <Tabs.Panel value="reports">Reports content.</Tabs.Panel>
      </Tabs>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="space-y-4">
        <Tabs default-value="a" size="sm">
          <Tabs.List>
            <Tabs.Tab value="a">Small</Tabs.Tab>
            <Tabs.Tab value="b">Tab</Tabs.Tab>
          </Tabs.List>
        </Tabs>
        <Tabs default-value="a" size="lg">
          <Tabs.List>
            <Tabs.Tab value="a">Large</Tabs.Tab>
            <Tabs.Tab value="b">Tab</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <Tabs default-value="one" orientation="vertical">
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
          <Tabs.Tab value="three">Three</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">First panel.</Tabs.Panel>
        <Tabs.Panel value="two">Second panel.</Tabs.Panel>
        <Tabs.Panel value="three">Third panel.</Tabs.Panel>
      </Tabs>
    </section>
  </div>
</template>
