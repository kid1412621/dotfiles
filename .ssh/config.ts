Host nuc.ts
  HostName nuc.java-sole.ts.net
  User kid
  ConnectTimeout 15
  AddKeysToAgent 1h

Match originalhost nuc exec "nc -w 2 -z nuc.java-sole.ts.net 22 >/dev/null 2>&1"
  HostName nuc.java-sole.ts.net
