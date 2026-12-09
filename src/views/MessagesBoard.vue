<template>
  <div class="messages-board page-view">
    <!-- Page Header -->
    <page-header v-bind="data.pageHeader" />

    <!-- Message Chat -->
    <message-chat />
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import PageHeader from '@/components/PageHeader.vue'
import MessageChat from '@/components/messages/MessageChat.vue'

// Data
import { data } from '@/assets/data/views/messagesBoard'
</script>
